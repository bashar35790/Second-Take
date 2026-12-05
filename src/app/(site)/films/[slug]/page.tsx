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
    return { title: "Film not found - Second Take" };
  }

  return {
    title: `${film.title} - Second Take`,
    description: film.synopsis,
  };
}

function FilmDetailFallback() {
  return (
    <>
      <section aria-hidden="true" className="pt-8 pb-10 md:pt-10 md:pb-16">
        <Container>
          <div className="h-11 w-32 animate-pulse rounded bg-[#eae5dc]" />

          <div className="mt-8 flex flex-col gap-7 md:mt-10 md:gap-8 lg:grid lg:grid-cols-12 lg:items-start lg:gap-12">
            <div className="contents lg:col-span-5 lg:block">
              <div className="order-1 space-y-4">
                <div className="h-10 w-3/4 animate-pulse rounded bg-[#eae5dc] sm:h-12" />
                <div className="h-4 w-48 animate-pulse rounded bg-[#eae5dc]" />
              </div>
              <div className="order-3 lg:mt-4">
                <div className="h-16 w-full animate-pulse rounded bg-[#eae5dc]" />
              </div>
            </div>
            <div className="order-2 aspect-16/10 w-full animate-pulse rounded-xs bg-[#eae5dc] lg:col-span-7" />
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
