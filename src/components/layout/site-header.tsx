"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { Container } from "./container";
import { Wordmark } from "./wordmark";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24);
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky inset-x-0 top-0 z-50 border-b border-transparent transition-colors duration-300",
        scrolled &&
          "border-hairline bg-paper/72 backdrop-blur-xl backdrop-saturate-150",
      )}
    >
      <Container className="flex h-16 items-center justify-between">
        <Wordmark />
        <nav className="flex items-center gap-1.5 sm:gap-3">
          <Button asChild variant="ghost" size="sm">
            <a
              href="https://github.com/SublimeAdel/metaparser"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </Button>
          <Button asChild size="sm">
            <Link href="/parse">Parse a URL</Link>
          </Button>
        </nav>
      </Container>
    </header>
  );
}
