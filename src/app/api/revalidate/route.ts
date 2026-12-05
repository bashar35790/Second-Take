import type { NextRequest } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { parseBody } from "next-sanity/webhook";

interface SanityWebhookPayload {
  _type?: string;
  slug?: string | { current?: string } | null;
}

const REVALIDATABLE_TYPES = new Set([
  "page",
  "film",
  "review",
  "genre",
  "siteSettings",
]);

function getSlug(payload: SanityWebhookPayload): string | null {
  if (typeof payload.slug === "string") {
    return payload.slug;
  }

  if (
    payload.slug &&
    typeof payload.slug === "object" &&
    typeof payload.slug.current === "string"
  ) {
    return payload.slug.current;
  }

  return null;
}

function json(
  body: { revalidated: boolean; now?: number; message?: string },
  status: number
) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;

  if (!secret) {
    return json(
      {
        revalidated: false,
        message: "SANITY_REVALIDATE_SECRET is not configured.",
      },
      500
    );
  }

  let parsed: Awaited<ReturnType<typeof parseBody<SanityWebhookPayload>>>;

  try {
    parsed = await parseBody<SanityWebhookPayload>(request, secret);
  } catch {
    return json(
      { revalidated: false, message: "Invalid webhook payload." },
      400
    );
  }

  if (!parsed.isValidSignature) {
    return json(
      { revalidated: false, message: "Invalid webhook signature." },
      401
    );
  }

  const body = parsed.body;

  if (
    !body ||
    typeof body._type !== "string" ||
    !REVALIDATABLE_TYPES.has(body._type)
  ) {
    return json(
      { revalidated: false, message: "Invalid webhook payload." },
      400
    );
  }

  revalidateTag(body._type, { expire: 0 });
  revalidatePath("/");
  revalidatePath("/films");

  const slug = getSlug(body);
  if (slug) {
    revalidatePath(`/films/${slug}`);
  }

  return json({ revalidated: true, now: Date.now() }, 200);
}
