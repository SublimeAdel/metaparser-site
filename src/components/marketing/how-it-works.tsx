import { Container } from "@/components/layout/container";

const STEPS = [
  {
    n: "01",
    title: "Paste a URL",
    body: "Any public page. We fetch it server-side and read its metadata with the metaparser engine.",
  },
  {
    n: "02",
    title: "See every preview",
    body: "Google search, Facebook, LinkedIn, Slack, and X — rendered pixel-close to the real thing.",
  },
  {
    n: "03",
    title: "Edit and compare",
    body: "Change the title, description, or image and watch every preview update instantly.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <h2 className="max-w-xl font-display text-3xl tracking-tight text-balance sm:text-4xl">
          Three steps, no sign-up.
        </h2>
        <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-3">
          {STEPS.map((step) => (
            <li key={step.n} className="relative">
              <span className="font-display text-2xl text-brand">{step.n}</span>
              <div className="mt-3 h-px w-full bg-hairline" />
              <h3 className="mt-4 font-display text-xl tracking-tight">
                {step.title}
              </h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
