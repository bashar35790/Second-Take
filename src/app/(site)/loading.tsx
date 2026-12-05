import { Container } from "@/components/layout/Container";

const SKELETON_ROWS = Array.from({ length: 4 }, (_, index) => index);

export default function Loading() {
  return (
    <div aria-hidden="true" className="bg-canvas">
      <section className="pt-10 pb-8 md:pt-16 md:pb-12">
        <Container>
          <div className="flex flex-col gap-7 md:gap-8 lg:grid lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="contents lg:col-span-5 lg:block">
              <div className="order-1 space-y-4">
                <div className="h-3 w-24 animate-pulse rounded bg-[#eae5dc]" />
                <div className="h-10 w-3/4 animate-pulse rounded bg-[#eae5dc] sm:h-12" />
                <div className="h-4 w-56 animate-pulse rounded bg-[#eae5dc]" />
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

      <section className="pb-16 md:pb-24">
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

            <div className="mt-6 border-t border-hairline sm:mt-8">
              {SKELETON_ROWS.map((row) => (
                <div
                  key={row}
                  className="flex items-center justify-between gap-3 border-b border-hairline py-4 md:gap-5 md:py-3"
                >
                  <div className="flex min-w-0 items-center gap-3 sm:gap-4 md:gap-5">
                    <div className="h-12 w-19.25 shrink-0 animate-pulse rounded-xs bg-[#eae5dc] sm:h-14 sm:w-24 md:h-15" />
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
