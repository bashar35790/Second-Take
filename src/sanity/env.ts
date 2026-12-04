import { z } from "zod";

const sanityEnvSchema = z.object({
  projectId: z
    .string()
    .min(1, "Missing NEXT_PUBLIC_SANITY_PROJECT_ID environment variable."),
  dataset: z
    .string()
    .min(1, "Missing NEXT_PUBLIC_SANITY_DATASET environment variable."),
  apiVersion: z
    .string()
    .regex(
      /^\d{4}-\d{2}-\d{2}$/,
      "NEXT_PUBLIC_SANITY_API_VERSION must be a YYYY-MM-DD date string."
    ),
});

const parsed = sanityEnvSchema.safeParse({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-01-01",
});

if (!parsed.success) {
  const details = parsed.error.issues
    .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
    .join("; ");
  throw new Error(`Invalid Sanity environment configuration: ${details}`);
}

export const projectId = parsed.data.projectId;
export const dataset = parsed.data.dataset;
export const apiVersion = parsed.data.apiVersion;
