import { Suspense } from "react";

import { FeaturedFilmBlock } from "@/components/blocks/FeaturedFilmBlock";
import { FilmDiscoveryBlock } from "@/components/blocks/FilmDiscoveryBlock";
import { Container } from "@/components/layout/Container";
import type { PageBlock } from "@/types/cms";

interface PageBuilderProps {
  blocks: PageBlock[];
}

function DiscoveryBlockFallback() {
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

export function PageBuilder({ blocks }: PageBuilderProps) {
  if (blocks.length === 0) {
    return (
      <Container className="py-16">
        <p className="font-sans text-sm text-secondary">
          No content blocks configured for this page yet.
        </p>
      </Container>
    );
  }

  return (
    <>
      {blocks.map((block) => {
        switch (block._type) {
          case "featuredFilmBlock":
            return <FeaturedFilmBlock key={block._key} block={block} />;
          case "filmDiscoveryBlock":
            return (
              <Suspense key={block._key} fallback={<DiscoveryBlockFallback />}>
                <FilmDiscoveryBlock block={block} />
              </Suspense>
            );
          default:
            return null;
        }
      })}
    </>
  );
}
