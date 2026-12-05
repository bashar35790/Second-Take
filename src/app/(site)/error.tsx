"use client";

import { useEffect } from "react";

import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";

interface SiteErrorProps {
  error: unknown;
  retry?: () => void;
  reset?: () => void;
}

export default function SiteError({ error, retry, reset }: SiteErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const handleRetry = retry ?? reset;

  return (
    <section className="py-20 md:py-28">
      <Container>
        <p className="font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-accent">
          Something went wrong
        </p>

        <h1 className="mt-3 font-serif text-[40px] leading-[1.05] tracking-[-0.01em] text-primary md:text-[48px]">
          We couldn&apos;t load this page
        </h1>

        <p className="mt-3 max-w-[52ch] font-sans text-[15px] leading-[1.6] text-secondary">
          The editing desk hit a snag while fetching this page. Please try again
          in a moment.
        </p>

        {handleRetry ? (
          <div className="mt-6">
            <Button variant="primary" size="md" onClick={() => handleRetry()}>
              Try again
            </Button>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
