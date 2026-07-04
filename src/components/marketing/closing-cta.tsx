import { Container } from "@/components/layout/container";
import { UrlForm } from "@/components/parse/url-form";

export function ClosingCta() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] border border-hairline bg-brand-tint px-6 py-14 text-center sm:px-12 sm:py-20">
          <h2 className="mx-auto max-w-2xl font-display text-4xl leading-[1.05] tracking-tight text-balance sm:text-5xl">
            Check a link in the time it takes to paste it.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
            No account, no rate limits, no catch. Built on the open-source
            metaparser package.
          </p>
          <div className="mx-auto mt-8 max-w-lg">
            <UrlForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
