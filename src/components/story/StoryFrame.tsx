import type { ReactNode } from "react";
import Link from "next/link";
import { BookCallButton } from "@/components/Button";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { IconShield } from "@/components/Icons";
import Sparkle from "@/components/Sparkle";
import OneOrderScroll from "@/components/home/OneOrderScroll";
import { brand } from "@/config/brand";
import { href, type Dict, type Locale } from "@/i18n";
import { clsx } from "@/lib/clsx";

const labels: Dict<{ how: string; example: string; book: string }> = {
  en: { how: "How it works, step by step", example: "Example data", book: "Book a discovery call" },
  sl: { how: "Kako deluje, korak za korakom", example: "Vzorčni podatki", book: "Rezervirajte uvodni klic" },
};

export type StoryCopy = {
  title: string;
  intro: string;
  /** One caption per step, in order. */
  steps: [string, string, string, string, string, string];
  /** Who approves, said once under the story. */
  approveLine: string;
};

/**
 * The frame every scroll story shares: the heading, the pinned stage with
 * the board and VALOR's gold line, one caption per step, and under it who
 * approves and the way to a call. A story supplies its five windows as
 * children, in order: `data-oo` = mail, paper, erp, card, outs (the driver,
 * OneOrderScroll, frames them by those names).
 *
 * The board is a picture for sighted visitors (aria-hidden); the six
 * captions are a real ordered list, so the same story reads in order
 * without it.
 */
export default function StoryFrame({
  id,
  locale,
  copy,
  className,
  children,
}: {
  id: string;
  locale: Locale;
  copy: StoryCopy;
  /** Extra classes on the scroll wrapper, for one story's own sizes. */
  className?: string;
  children: ReactNode;
}) {
  const l = labels[locale];
  return (
    <Section id={id} tone="void" className="oo-section pt-24 md:pt-32">
      <Container>
        {/* Above the stage, which starts behind the heading (see the story lift in globals.css). */}
        <Reveal className="relative z-[1] text-center">
          <h2 className="font-display t-statement text-cream">{copy.title}</h2>
          <p className="mx-auto mt-5 max-w-[38rem] text-lg leading-relaxed text-cream/65 md:mt-6 md:text-xl md:leading-relaxed">{copy.intro}</p>
        </Reveal>
      </Container>

      <OneOrderScroll className={className}>
        <div className="oo-stage">
          <div className="oo-view" aria-hidden="true">
            <div className="oo-board">
              {/* VALOR: the gold line the document travels on, and the mark at its head. */}
              <i className="oo-line" />
              <span className="oo-head">
                <Sparkle className="h-[0.95em] w-[0.95em]" />
              </span>
              {children}
            </div>
          </div>

          <div className="oo-foot">
            <ol className="oo-caps">
              {copy.steps.map((step, i) => (
                <li key={step} className={clsx("oo-cap", i === 0 && "is-on")}>
                  {step.startsWith("VALOR ") ? (
                    <span>
                      <span className="text-gold">VALOR</span>
                      {step.slice(5)}
                    </span>
                  ) : (
                    <span>{step}</span>
                  )}
                </li>
              ))}
            </ol>
            <div className="oo-ticks" aria-hidden="true">
              {copy.steps.map((step, i) => (
                <i key={step} className={clsx("oo-tick", i === 0 && "is-on")} />
              ))}
            </div>
            <p className="oo-example">{l.example}</p>
          </div>
        </div>
      </OneOrderScroll>

      <Container>
        <Reveal className="flex flex-col gap-7 pb-16 pt-10 md:flex-row md:items-center md:justify-between md:gap-10 md:pb-20 md:pt-12">
          <p className="flex items-start gap-3 text-[1.0625rem] leading-relaxed text-cream/85">
            <IconShield className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
            {copy.approveLine}
          </p>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3 md:flex-nowrap">
            <BookCallButton href={brand.bookingUrl} label={l.book} className="whitespace-nowrap" />
            <Link
              href={href(locale, "/how-it-works")}
              className="group inline-flex min-h-11 items-center gap-2 whitespace-nowrap text-[0.9375rem] font-medium text-gold transition-colors hover:text-gold-light"
            >
              {l.how}
              <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">
                →
              </span>
            </Link>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
