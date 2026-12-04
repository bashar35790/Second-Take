import { Suspense } from "react";

import { PageBuilder } from "@/components/blocks/PageBuilder";
import { Container } from "@/components/layout/Container";
import { getPageBySlug } from "@/sanity/queries";

function HomeFallback() {
  return (
    <Container className="py-12 md:py-16">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-4 lg:col-span-5">
          <div className="h-3 w-24 animate-pulse rounded bg-[#eae5dc]" />
          <div className="h-14 w-3/4 animate-pulse rounded bg-[#eae5dc]" />
          <div className="h-4 w-48 animate-pulse rounded bg-[#eae5dc]" />
          <div className="h-16 w-full animate-pulse rounded bg-[#eae5dc]" />
          <div className="h-10 w-32 animate-pulse rounded bg-[#eae5dc]" />
        </div>
        <div className="aspect-1200/760 w-full animate-pulse rounded-xs bg-[#eae5dc] lg:col-span-7" />
      </div>
    </Container>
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
