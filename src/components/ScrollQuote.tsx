"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Citat čiji se tekst pomera horizontalno (paralaks) u zavisnosti od pozicije
 * skrola. Pozadinska reč i sam citat klize u suprotnim smerovima.
 */
export default function ScrollQuote() {
  const sectionRef = useRef<HTMLElement>(null);
  // progress: 0 kada sekcija ulazi na dno ekrana, 1 kada izlazi na vrhu
  const [progress, setProgress] = useState(0.5);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 → tek ušla odozdo, 1 → tek izašla odozgo
      const p = (vh - rect.top) / (vh + rect.height);
      setProgress(Math.min(Math.max(p, 0), 1));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // -0.5..0.5 oko centra → simetrično pomeranje
  const centered = progress - 0.5;

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden py-32"
      aria-label="Citat"
    >
      {/* Pozadinska reč klizi udesno */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        style={{ transform: `translateX(${centered * 40}%)` }}
      >
        <span className="font-display text-[24vw] font-black leading-none text-ink/[.05] select-none">
          piši
        </span>
      </div>

      {/* Citat klizi ulevo, suprotno od pozadine */}
      <blockquote
        className="relative mx-auto max-w-3xl px-6 text-center"
        style={{ transform: `translateX(${centered * -12}%)` }}
      >
        <p className="font-display text-2xl font-medium leading-relaxed text-ink sm:text-4xl">
          Verujem da najbolji tekstovi nastaju iz radoznalosti, a ne iz obaveze.
          Zato pišem onda kada imam šta da kažem — i trudim se da svaki tekst
          nešto vredi.
        </p>
        <footer className="mt-8 text-sm font-medium uppercase tracking-widest text-ink-soft">
          — Luka
        </footer>
      </blockquote>
    </section>
  );
}
