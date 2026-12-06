"use client";

import { useEffect, useState } from "react";
import type { Dict, Locale } from "@/i18n";
import { clsx } from "@/lib/clsx";

/** Homepage chapters, in page order. Each id must exist on the page. */
const chapters: { id: string; label: Dict }[] = [
  { id: "problem", label: { en: "What changes", sl: "Kaj se spremeni" } },
  { id: "who-we-help", label: { en: "Who we help", sl: "Komu pomagamo" } },
  { id: "calculator", label: { en: "Your cost today", sl: "Vaš strošek danes" } },
  { id: "reach", label: { en: "Where we work", sl: "Kje delamo" } },
  { id: "team", label: { en: "Team", sl: "Ekipa" } },
  { id: "answers", label: { en: "Questions", sl: "Vprašanja" } },
  { id: "book", label: { en: "Start", sl: "Začetek" } },
];

/** Vertical distance between two dots, in rem (the row height). */
const ROW = 1.75;

/**
 * A quiet progress rail on the left edge (wide screens only), so the long
 * homepage reads as one story: a slim capsule with one dot per chapter, a
 * gold marker that slides to the chapter on screen, and that chapter's name
 * next to it (always on very wide screens, on hover otherwise). Shown only
 * from 1440px, where the page margin is wide enough not to overlap text, and
 * hidden over the hero. The active chapter is the one crossing the middle of
 * the screen. Transform and opacity only, no scroll listener.
 */
export default function ChapterNav({ locale = "en" }: { locale?: Locale }) {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const els = chapters.map((c) => document.getElementById(c.id));
    const first = els.find((el): el is HTMLElement => !!el);
    // A chapter becomes active when it crosses the middle of the screen.
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(els.indexOf(e.target as HTMLElement));
        });
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    els.forEach((el) => el && io.observe(el));
    // Above the first chapter (the hero and the logo strip), hide the rail:
    // watch a line at the middle of the screen against everything before it.
    const hero = new IntersectionObserver(
      ([e]) => {
        if (!first) return;
        if (!e.isIntersecting && first.getBoundingClientRect().top > window.innerHeight / 2) setActive(null);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    if (first) hero.observe(first);
    return () => {
      io.disconnect();
      hero.disconnect();
    };
  }, []);

  const shown = active !== null;
  const at = active ?? 0;

  return (
    <nav
      aria-label={locale === "sl" ? "Poglavja" : "Chapters"}
      className={clsx(
        "fixed left-5 top-1/2 z-30 hidden -translate-y-1/2 transition-opacity duration-500 min-[1440px]:block 2xl:left-8",
        shown ? "opacity-100" : "pointer-events-none opacity-0",
      )}
    >
      {/* A slim dark capsule, so the rail reads on dark and on light sections. */}
      <div className="w-[1.375rem] rounded-full bg-obsidian/90 py-1.5 ring-1 ring-cream/[0.12]">
        <ol className="relative">
          {/* The line, and the part of it already read. */}
          <span
            aria-hidden="true"
            className="absolute left-1/2 w-px -translate-x-1/2 bg-cream/20"
            style={{ top: `${ROW / 2}rem`, bottom: `${ROW / 2}rem` }}
          />
          <span
            aria-hidden="true"
            className="absolute left-1/2 w-px origin-top bg-gold/80 transition-transform duration-500 ease-out"
            style={{
              top: `${ROW / 2}rem`,
              height: `${ROW * (chapters.length - 1)}rem`,
              transform: `translateX(-50%) scaleY(${at / (chapters.length - 1)})`,
            }}
          />
          {/* The marker that slides to the chapter on screen. */}
          <span
            aria-hidden="true"
            className="absolute left-1/2 h-[7px] w-[7px] rounded-full bg-gold transition-transform duration-500 ease-out"
            style={{ top: `calc(${ROW / 2}rem - 3.5px)`, transform: `translate(-50%, ${at * ROW}rem)` }}
          />
          {chapters.map((c, i) => {
            const on = i === active;
            return (
              <li key={c.id} style={{ height: `${ROW}rem` }}>
                <a href={`#${c.id}`} aria-current={on ? "true" : undefined} className="group relative block h-full">
                  <span
                    aria-hidden="true"
                    className={clsx(
                      "absolute left-1/2 top-1/2 h-[3px] w-[3px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-colors duration-300",
                      i <= at ? "bg-transparent" : "bg-cream/45 group-hover:bg-cream",
                    )}
                  />
                  <span
                    className={clsx(
                      "pointer-events-none absolute left-full top-1/2 ml-2.5 -translate-y-1/2 whitespace-nowrap rounded-full bg-obsidian/90 px-2.5 py-1 text-xs font-medium ring-1 ring-cream/[0.12] transition-opacity duration-300",
                      on
                        ? "text-cream opacity-0 group-hover:opacity-100 2xl:opacity-100"
                        : "text-cream/80 opacity-0 group-hover:opacity-100",
                    )}
                  >
                    {c.label[locale]}
                  </span>
                </a>
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
