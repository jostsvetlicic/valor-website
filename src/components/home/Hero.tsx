import { Fragment } from "react";
import Link from "next/link";
import { BookCallButton } from "@/components/Button";
import ClientRow, { hasClientRow } from "@/components/home/ClientRow";
import HeroPass from "@/components/home/HeroPass";
import { brand } from "@/config/brand";
import { href, type Dict, type Locale } from "@/i18n";

const copy: Dict<{ headline: [string, string]; description: string; book: string; demo: string }> = {
  en: {
    headline: ["We build the system", "your business runs on."],
    description: brand.description,
    book: "Book a discovery call",
    demo: "Try the interactive demo",
  },
  sl: {
    headline: ["Gradimo sistem, na katerem", "deluje vaše podjetje."],
    description: brand.descriptionSl,
    book: "Rezervirajte uvodni klic",
    demo: "Preizkusite interaktivni demo",
  },
};

const WORD_START_MS = 80;
const WORD_STEP_MS = 55;
const enter = (delay: number, y = 16, duration = 0.6) =>
  ({ "--enter-delay": `${delay}ms`, "--enter-y": `${y}px`, "--enter-duration": `${duration}s` }) as React.CSSProperties;

/**
 * Homepage hero, on one centre line: the sentence, the pitch, one button,
 * then a single moving picture of the work (HeroPass) and, when switched on
 * (FEATURES.brandLogos), the client names.
 */
export default function Hero({ locale = "en" }: { locale?: Locale }) {
  const t = copy[locale];
  let wordIndex = 0;
  return (
    <section className="surface-base relative isolate pb-12 pt-32 md:pb-14 md:pt-36 xl:pt-40">
      <div className="relative mx-auto w-full max-w-7xl px-6 text-center md:px-10">
        <h1 className="font-display t-hero text-cream">
          {t.headline.map((line, li) => (
            <Fragment key={line}>
              {/* A real space between the two lines, so the heading reads as one
                  sentence to search engines and screen readers, and wraps freely
                  on phones. */}
              {li > 0 && " "}
              <span className="md:block">
                {line.split(" ").map((word, wi, all) => (
                  <span key={wi}>
                    <span className="enter inline-block" style={enter(WORD_START_MS + wordIndex++ * WORD_STEP_MS, 18, 0.55)}>
                      {word}
                    </span>
                    {wi < all.length - 1 && " "}
                  </span>
                ))}
              </span>
            </Fragment>
          ))}
        </h1>

        {/* The page's Largest Contentful Paint: it settles in without a fade. */}
        <p
          style={enter(0, 10, 0.7)}
          className="enter-settle mx-auto mt-6 max-w-[41rem] text-lg leading-relaxed text-grey md:mt-7 md:text-xl md:leading-relaxed"
        >
          {t.description}
        </p>

        <div style={enter(420)} className="enter mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 md:mt-9">
          <BookCallButton href={brand.bookingUrl} label={t.book} />
          <Link
            href={href(locale, "/demo")}
            className="group inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-medium text-cream/85 transition-colors hover:text-gold"
          >
            {t.demo}
            <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">
              →
            </span>
          </Link>
        </div>
      </div>

      <div style={enter(300, 24, 0.9)} className="enter mt-14 md:mt-16">
        <HeroPass locale={locale} />
      </div>

      {hasClientRow && (
        <div style={enter(560)} className="enter mx-auto mt-11 w-full max-w-7xl px-6 md:mt-14 md:px-10">
          <ClientRow locale={locale} />
        </div>
      )}
    </section>
  );
}
