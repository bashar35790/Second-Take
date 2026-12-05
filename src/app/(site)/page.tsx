import { Suspense } from "react";

import { PageBuilder } from "@/components/blocks/PageBuilder";
import { Container } from "@/components/layout/Container";
import { getPageBySlug } from "@/sanity/queries";

function HomeFallback() {
  return (
    <section aria-hidden="true" className="pt-10 pb-8 md:pt-16 md:pb-12">
      <Container>
        <div className="flex flex-col gap-7 md:gap-8 lg:grid lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="contents lg:col-span-5 lg:block">
            <div className="order-1 space-y-4">
              <div className="h-3 w-24 animate-pulse rounded bg-[#eae5dc]" />
              <div className="h-10 w-3/4 animate-pulse rounded bg-[#eae5dc] sm:h-12" />
              <div className="h-4 w-48 animate-pulse rounded bg-[#eae5dc]" />
            </div>
            <div className="order-3 space-y-5 lg:mt-4">
              <div className="h-16 w-full animate-pulse rounded bg-[#eae5dc]" />
              <div className="h-12 w-full animate-pulse rounded bg-[#eae5dc] sm:w-36" />
            </div>
          </div>
          <div className="order-2 aspect-16/10 w-full animate-pulse rounded-xs bg-[#eae5dc] lg:col-span-7" />
        </div>
      </Container>
    </section>
  );
}

async function HomePageContent() {
  const page = await getPageBySlug("home");

  if (!page) {
    return (
      <Container className="py-16">
        <div className="rounded-md border border-hairline bg-surface p-8">
          <h1 className="font-serif text-3xl text-primary">
            Home page not found in CMS
          </h1>
          <p className="mt-2 font-sans text-sm text-secondary">
            Publish a Page document with slug{" "}
            <code className="rounded bg-[#eae5dc] px-1.5 py-0.5 text-primary">
              home
            </code>{" "}
            in Sanity Studio (or run{" "}
            <code className="rounded bg-[#eae5dc] px-1.5 py-0.5 text-primary">
              npm run seed
            </code>
            ) to populate content.
          </p>
        </div>
      </Container>
    );
  }

  return <PageBuilder blocks={page.blocks} />;
}

export default function HomePage() {
  return (
    <Suspense fallback={<HomeFallback />}>
      <HomePageContent />
    </Suspense>
  );
}
