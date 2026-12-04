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
        <div className="border-t border-hairline pt-10 md:pt-12">
          <div className="h-9 w-48 animate-pulse rounded bg-[#eae5dc]" />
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
