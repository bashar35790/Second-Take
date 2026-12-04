import { createClient, type QueryParams } from "@sanity/client";

import { apiVersion, dataset, projectId } from "./env";

const bypassCache =
  process.env.NODE_ENV === "development" ||
  !process.env.SANITY_REVALIDATE_SECRET;

export const sanityClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
  perspective: "published",
});

export interface SanityFetchOptions {
  query: string;
  params?: QueryParams;
  tags?: string[];
}

export async function sanityFetch<T>({
  query,
  params = {},
  tags = [],
}: SanityFetchOptions): Promise<T> {
  if (bypassCache) {
    return sanityClient.fetch<T>(query, params, { cache: "no-store" });
  }

  return sanityClient.fetch<T>(query, params, { next: { tags } });
}
