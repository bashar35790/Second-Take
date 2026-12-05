import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { FilmDetailHero } from "@/components/film/FilmDetailHero";
import { ReviewsSection } from "@/components/film/ReviewsSection";
import { Container } from "@/components/layout/Container";
import { getFilmBySlug } from "@/sanity/queries";

interface FilmPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: FilmPageProps): Promise<Metadata> {
  const { slug } = await params;
  const film = await getFilmBySlug(slug);

  if (!film) {
    return { title: "Film not found — Second Take" };
  }

  return {
    title: `${film.title} — Second Take`,
    description: film.synopsis,
  };
}

function FilmDetailFallback() {
  return (
    <>
      <section aria-hidden="true" className="pt-8 pb-10 md:pt-10 md:pb-14">
        <Container>
          <div className="h-9 w-32 animate-pulse rounded bg-[#eae5dc]" />

          <div className="mt-8 grid grid-cols-1 items-center gap-8 md:mt-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-4 lg:col-span-5">
              <div className="h-14 w-3/4 animate-pulse rounded bg-[#eae5dc]" />
              <div className="h-4 w-48 animate-pulse rounded bg-[#eae5dc]" />
              <div className="h-16 w-full animate-pulse rounded bg-[#eae5dc]" />
            </div>
            <div className="aspect-1200/760 w-full animate-pulse rounded-xs bg-[#eae5dc] lg:col-span-7" />
          </div>
        </Container>
      </section>

      <section aria-hidden="true" className="pb-16 md:pb-24">
        <Container>
          <div className="h-72 w-full animate-pulse rounded-md bg-[#eae5dc]" />
        </Container>
      </section>
    </>
  );
}

async function FilmPageContent({ params }: FilmPageProps) {
  const { slug } = await params;
  const film = await getFilmBySlug(slug);

  if (!film) {
    notFound();
  }

  return (
    <>
      <FilmDetailHero film={film} />
      <ReviewsSection film={film} />
    </>
  );
}

export default function FilmPage({ params }: FilmPageProps) {
  return (
    <Suspense fallback={<FilmDetailFallback />}>
      <FilmPageContent params={params} />
    </Suspense>
  );
}
