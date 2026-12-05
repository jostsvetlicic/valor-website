import { Fragment } from "react";
import Link from "next/link";
import { BookCallButton } from "@/components/Button";
import ClientRow from "@/components/home/ClientRow";
import HeroParticles from "@/components/home/HeroParticles";
import HeroSystem from "@/components/home/HeroSystem";
import { brand } from "@/config/brand";
import { href, type Dict, type Locale } from "@/i18n";

// Headline in two lines, the second in gold. Each word enters on its own beat.
type Line = { text: string; gold?: boolean };

const copy: Dict<{ headline: Line[]; description: string; book: string; demo: string }> = {
  en: {
    headline: [{ text: "We build the system" }, { text: "your business runs on.", gold: true }],
    description: brand.description,
    book: "Book a discovery call",
    demo: "Try the interactive demo",
  },
  sl: {
    headline: [{ text: "Gradimo sistem, na katerem" }, { text: "deluje vaše podjetje.", gold: true }],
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
 * Homepage hero. The headline runs wide on the left with the pitch and the
 * two actions beside it; under them, across the full width, the live system
 * panel (HeroSystem) shows example work arriving, being handled and landing
 * in the client's tools. The client names close the hero.
 */
export default function Hero({ locale = "en" }: { locale?: Locale }) {
  const t = copy[locale];
  let wordIndex = 0;
  return (
    <section className="surface-base relative isolate pb-10 pt-28 md:pb-12 md:pt-32 lg:pt-36">
      <HeroParticles />
      <div className="relative mx-auto w-full max-w-[96rem] px-6 md:px-10">
        <div className="grid items-end gap-x-12 gap-y-7 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <h1 className="font-display t-hero text-cream">
            {t.headline.map((line, li) => (
              <Fragment key={line.text}>
                {/* A real space between the two lines, so the heading reads as one
                    sentence to search engines and screen readers. */}
                {li > 0 && " "}
                <span className={line.gold ? "block text-gold" : "block"}>
                  {line.text.split(" ").map((word, wi, all) => (
                    <span key={wi}>
                      <span
                        className="enter inline-block"
                        style={enter(WORD_START_MS + wordIndex++ * WORD_STEP_MS, 18, 0.55)}
                      >
                        {word}
                      </span>
                      {wi < all.length - 1 && " "}
                    </span>
                  ))}
                </span>
              </Fragment>
            ))}
          </h1>

          <div className="lg:pb-2">
            {/* The page's Largest Contentful Paint: it settles in without a fade. */}
            <p style={enter(0, 10, 0.7)} className="enter-settle max-w-xl text-lg leading-relaxed text-grey">
              {t.description}
            </p>
            <div style={enter(420)} className="enter mt-6 flex flex-wrap items-center gap-3">
              <BookCallButton href={brand.bookingUrl} label={t.book} />
              <Link
                href={href(locale, "/demo")}
                className="group inline-flex items-center gap-2 rounded-pill border border-cream/25 px-6 py-3 text-[0.9375rem] font-medium text-cream transition-colors hover:border-gold hover:text-gold"
              >
                {t.demo}
                <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">
                  →
                </span>
              </Link>
            </div>
          </div>
        </div>

        <div style={enter(260, 28, 0.9)} className="enter mt-10 lg:mt-12">
          <HeroSystem locale={locale} />
        </div>

        <div style={enter(520)} className="enter mt-8 lg:mt-9">
          <ClientRow locale={locale} />
        </div>
      </div>
    </section>
  );
}
