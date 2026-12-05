import { Container } from "@/components/layout/Container";

const SKELETON_ROWS = Array.from({ length: 4 }, (_, index) => index);

export default function Loading() {
  return (
    <div aria-hidden="true" className="bg-canvas">
      <section className="py-10 md:py-14">
        <Container>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-4 lg:col-span-5">
              <div className="h-3 w-24 animate-pulse rounded bg-[#eae5dc]" />
              <div className="h-12 w-3/4 animate-pulse rounded bg-[#eae5dc] sm:h-14" />
              <div className="h-4 w-56 animate-pulse rounded bg-[#eae5dc]" />
              <div className="h-16 w-full animate-pulse rounded bg-[#eae5dc]" />
              <div className="h-10 w-32 animate-pulse rounded bg-[#eae5dc]" />
            </div>

            <div className="aspect-1200/760 w-full animate-pulse rounded-xs bg-[#eae5dc] lg:col-span-7" />
          </div>
        </Container>
      </section>

      <section className="pb-16 md:pb-24">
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

            <div className="mt-8">
              {SKELETON_ROWS.map((row) => (
                <div
                  key={row}
                  className="flex items-center justify-between gap-4 border-b border-hairline py-4 md:py-5"
                >
                  <div className="flex min-w-0 items-center gap-4 md:gap-5">
                    <div className="h-11.5 w-19 shrink-0 animate-pulse rounded-xs bg-[#eae5dc] sm:h-14.5 sm:w-24" />
                    <div className="space-y-2">
                      <div className="h-5 w-40 animate-pulse rounded bg-[#eae5dc]" />
                      <div className="h-3 w-24 animate-pulse rounded bg-[#eae5dc]" />
                    </div>
                  </div>

                  <div className="h-4 w-20 shrink-0 animate-pulse rounded bg-[#eae5dc]" />
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
