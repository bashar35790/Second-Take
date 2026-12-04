import { FilmRow } from "@/components/film/FilmRow";
import { Container } from "@/components/layout/Container";
import { filterAndSortFilms } from "@/lib/filters";
import { getAllFilmsForDiscovery } from "@/sanity/queries";
import type { FilmDiscoveryBlockData } from "@/types/cms";

interface FilmDiscoveryBlockProps {
  block: FilmDiscoveryBlockData;
}

export async function FilmDiscoveryBlock({ block }: FilmDiscoveryBlockProps) {
  const headingId = `discover-heading-${block._key}`;
  const allFilms = await getAllFilmsForDiscovery();
  const sortedFilms = filterAndSortFilms(allFilms, {
    genre: "all",
    year: "all",
    sort: block.defaultSort,
  });

  return (
    <section aria-labelledby={headingId} className="pb-16 md:pb-24">
      <Container>
        <div className="border-t border-hairline pt-10 md:pt-12">
          <h2
            id={headingId}
            className="font-serif text-[32px] leading-[1.1] tracking-[-0.01em] text-primary md:text-[36px]"
          >
            {block.heading || "Discover films"}
          </h2>

          {sortedFilms.length > 0 ? (
            <div className="mt-8">
              {sortedFilms.map((film) => (
                <FilmRow key={film._id} film={film} />
              ))}
            </div>
          ) : (
            <p className="mt-8 py-8 font-sans text-sm text-secondary">
              No films available yet.
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}
