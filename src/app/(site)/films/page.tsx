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
        <div className="border-t border-hairline pt-8 md:pt-12">
          <div className="flex flex-col gap-5 sm:gap-6 md:flex-row md:items-end md:justify-between">
            <div className="h-9 w-48 animate-pulse rounded bg-[#eae5dc]" />
            <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:w-auto md:min-w-105">
              <div className="h-11.5 w-full animate-pulse rounded bg-[#eae5dc]" />
              <div className="h-11.5 w-full animate-pulse rounded bg-[#eae5dc]" />
              <div className="col-span-2 h-11.5 w-full animate-pulse rounded bg-[#eae5dc] sm:col-span-1" />
            </div>
          </div>

          <div className="mt-6 space-y-4 border-t border-hairline pt-4 sm:mt-8">
            <div className="h-16 w-full animate-pulse rounded bg-[#eae5dc]" />
            <div className="h-16 w-full animate-pulse rounded bg-[#eae5dc]" />
            <div className="h-16 w-full animate-pulse rounded bg-[#eae5dc]" />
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
