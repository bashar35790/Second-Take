import type { Metadata } from "next";
import { Suspense } from "react";

import { FilmDiscoveryBlock } from "@/components/blocks/FilmDiscoveryBlock";
import { PageBuilder } from "@/components/blocks/PageBuilder";
import { Container } from "@/components/layout/Container";
import { getPageBySlug } from "@/sanity/queries";
import type { FilmDiscoveryBlockData } from "@/types/cms";

export const metadata: Metadata = {
  title: "Films - Second Take",
  description:
    "Browse the Second Take film directory. Filter by genre and release year, sort by rating, and read in-depth editor reviews.",
};

const DEFAULT_DISCOVERY_BLOCK: FilmDiscoveryBlockData = {
  _type: "filmDiscoveryBlock",
  _key: "films-directory",
  heading: "Discover films",
  showGenreFilter: true,
  showYearFilter: true,
  showSortControl: true,
  defaultSort: "highest-rated",
};

function FilmsFallback() {
  return (
    <section aria-hidden="true" className="pb-16 md:pb-24">
      <Container>
        <div className="border-t border-hairline pt-10 md:pt-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="h-9 w-48 animate-pulse rounded bg-[#eae5dc]" />
            <div className="grid grid-cols-1 gap-3 sm:min-w-105 sm:grid-cols-3 sm:gap-4">
              <div className="h-16 w-full animate-pulse rounded bg-[#eae5dc]" />
              <div className="h-16 w-full animate-pulse rounded bg-[#eae5dc]" />
              <div className="h-16 w-full animate-pulse rounded bg-[#eae5dc]" />
            </div>
          </div>

          <div className="mt-8 space-y-4">
            <div className="h-20 w-full animate-pulse rounded bg-[#eae5dc]" />
            <div className="h-20 w-full animate-pulse rounded bg-[#eae5dc]" />
            <div className="h-20 w-full animate-pulse rounded bg-[#eae5dc]" />
          </div>
        </div>
      </Container>
    </section>
  );
}

async function FilmsPageContent() {
  const page = await getPageBySlug("films");

  return (
    <>
      <h1 className="sr-only">Films</h1>
      {page && page.blocks.length > 0 ? (
        <PageBuilder blocks={page.blocks} />
      ) : (
        <FilmDiscoveryBlock block={DEFAULT_DISCOVERY_BLOCK} />
      )}
    </>
  );
}

export default function FilmsPage() {
  return (
    <Suspense fallback={<FilmsFallback />}>
      <FilmsPageContent />
    </Suspense>
  );
}
