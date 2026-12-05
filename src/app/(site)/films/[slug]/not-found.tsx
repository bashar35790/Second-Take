import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";

export default function FilmNotFound() {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <p className="font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-accent">
          404
        </p>

        <h1 className="mt-3 font-serif text-[40px] leading-[1.05] tracking-[-0.01em] text-primary md:text-[48px]">
          Film not found
        </h1>

        <p className="mt-3 max-w-[52ch] font-sans text-[15px] leading-[1.6] text-secondary">
          The film you are looking for may have been moved or is no longer in the
          archive.
        </p>

        <div className="mt-6">
          <Button href="/" variant="secondary" size="sm">
            <span aria-hidden="true">←</span>
            Back to films
          </Button>
        </div>
      </Container>
    </section>
  );
}
