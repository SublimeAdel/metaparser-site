import { ClosingCta } from "@/components/marketing/closing-cta";
import { Hero } from "@/components/marketing/hero";
import { HowItWorks } from "@/components/marketing/how-it-works";
import { WhatWeShow } from "@/components/marketing/what-we-show";

export default function HomePage() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <WhatWeShow />
      <ClosingCta />
    </>
  );
}
