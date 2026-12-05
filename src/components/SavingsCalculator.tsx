"use client";

import { useId, useEffect, useRef, useState } from "react";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { brand } from "@/config/brand";
import type { Dict, Locale } from "@/i18n";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * What manual document work costs today, from the visitor's own numbers.
 * Deliberately shows only the current cost: an "after" figure would need an
 * assumed saving, and the one-week test is what measures the real one.
 * Runs entirely in the browser; nothing is sent anywhere.
 */

const HOURS_PER_FTE_MONTH = 160;
/** How many "one full-time person" blocks the result shows. */
const PEOPLE_SHOWN = 5;

const copy: Dict<{
  title: string;
  intro: string;
  fields: { docs: string; docsHelp: string; minutes: string; days: string; rate: string };
  results: { hours: string; month: string; year: string; fte: string };
  /** The working behind each figure, in the visitor's own numbers. */
  hoursWork: (docs: string, minutes: string, days: number) => string;
  monthWork: (hours: string, rate: string) => string;
  hourUnit: string;
  fteNote: string;
  note: string;
  cta: string;
}> = {
  en: {
    title: "What does retyping cost you today?",
    intro: "Put in your own numbers. Nothing is sent anywhere.",
    fields: {
      docs: "Documents per day",
      docsHelp: "Orders, invoices, delivery notes",
      minutes: "Minutes per document, by hand",
      days: "Working days per month",
      rate: "Hourly cost of one employee (EUR)",
    },
    results: { hours: "Hours per month", month: "Cost per month", year: "Cost per year", fte: "Full-time people" },
    hoursWork: (docs, minutes, days) => `${docs} a day × ${minutes} min × ${days} ${days === 1 ? "day" : "days"}`,
    monthWork: (hours, rate) => `${hours} h × ${rate} an hour`,
    hourUnit: "h",
    fteNote: "Based on 160 working hours a month.",
    note: "Example values. Change them to yours. The one-week test measures the real minutes on your documents, before and after.",
    cta: "Book a discovery call",
  },
  sl: {
    title: "Koliko vas danes stane pretipkavanje?",
    intro: "Vnesite svoje številke. Nič se ne pošlje nikamor.",
    fields: {
      docs: "Dokumentov na dan",
      docsHelp: "Naročila, računi, dobavnice",
      minutes: "Minut na dokument, ročno",
      days: "Delovnih dni na mesec",
      rate: "Urna cena zaposlenega (EUR)",
    },
    results: { hours: "Ur na mesec", month: "Strošek na mesec", year: "Strošek na leto", fte: "Zaposlenih s polnim delovnim časom" },
    hoursWork: (docs, minutes, days) => `${docs} na dan × ${minutes} min × ${days} ${days === 1 ? "dan" : "dni"}`,
    monthWork: (hours, rate) => `${hours} h × ${rate} na uro`,
    hourUnit: "h",
    fteNote: "Ob 160 delovnih urah na mesec.",
    note: "Vrednosti so primer. Spremenite jih v svoje. Tedenski test izmeri prave minute na vaših dokumentih, prej in potem.",
    cta: "Rezervirajte uvodni klic",
  },
};

type FieldProps = {
  label: string;
  help?: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
};

/** One input: the label, the value (typed or dragged) and a slider whose track fills up to the thumb. */
function Field({ label, help, value, min, max, step, onChange }: FieldProps) {
  const id = useId();
  const clamp = (v: number) => Math.min(max, Math.max(min, Number.isFinite(v) ? v : min));
  const filled = ((value - min) / (max - min)) * 100;
  return (
    <div className="border-t border-cream/[0.1] py-5 first:border-t-0 first:pt-0 last:pb-0">
      <div className="flex items-end justify-between gap-4">
        <label htmlFor={id} className="text-[0.95rem] font-medium text-cream">
          {label}
          {help && <span className="mt-0.5 block text-xs font-normal text-grey">{help}</span>}
        </label>
        <input
          type="number"
          inputMode="decimal"
          aria-label={label}
          value={value}
          min={min}
          max={max}
          step={step}
          onChange={(e) => onChange(clamp(parseFloat(e.target.value)))}
          className="calc-num w-[5.5rem] rounded-lg border border-cream/15 bg-cream/[0.04] px-3 py-1.5 text-right font-display text-xl font-semibold tabular-nums text-cream outline-none transition-colors hover:border-cream/30 focus:border-gold"
        />
      </div>
      <input
        id={id}
        type="range"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(e) => onChange(clamp(parseFloat(e.target.value)))}
        style={{ "--fill": `${filled}%` } as React.CSSProperties}
        className="calc-range mt-4 w-full"
      />
    </div>
  );
}

/**
 * A number that rolls to its new value (about 0.4 s, easing out) instead of
 * jumping. Screen readers get only the final value.
 */
function Rolling({ value, format }: { value: number; format: (n: number) => string }) {
  const el = useRef<HTMLSpanElement>(null);
  const shown = useRef(value);
  // The text is written by the effect below; React only renders the first value.
  const [initial] = useState(() => format(value));

  // Animates the text directly, so dragging a slider doesn't re-render React
  // sixty times a second.
  useEffect(() => {
    const node = el.current;
    if (!node) return;
    const from = shown.current;
    if (from === value || prefersReducedMotion()) {
      shown.current = value;
      node.textContent = format(value);
      return;
    }
    let raf = 0;
    let start = 0;
    const tick = (now: number) => {
      if (!start) start = now;
      const p = Math.min(1, (now - start) / 400);
      shown.current = from + (value - from) * (1 - Math.pow(1 - p, 3));
      node.textContent = format(shown.current);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, format]);

  return (
    <>
      <span ref={el} aria-hidden="true" className="tabular-nums">
        {initial}
      </span>
      <span className="sr-only">{format(value)}</span>
    </>
  );
}

export default function SavingsCalculator({ locale = "en", id = "calculator" }: { locale?: Locale; id?: string }) {
  const t = copy[locale];
  const [docs, setDocs] = useState(40);
  const [minutes, setMinutes] = useState(6);
  const [days, setDays] = useState(21);
  const [rate, setRate] = useState(25);

  const hours = (docs * minutes * days) / 60;
  const month = hours * rate;
  const year = month * 12;
  const fte = hours / HOURS_PER_FTE_MONTH;

  const tag = locale === "sl" ? "sl-SI" : "en-GB";
  const eur = new Intl.NumberFormat(tag, { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
  const num = new Intl.NumberFormat(tag, { maximumFractionDigits: 0 });
  const dec = new Intl.NumberFormat(tag, { maximumFractionDigits: 1 });

  return (
    <section id={id} className="surface-void py-20 md:py-28">
      <Container>
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[0.95fr_1.05fr]">
          {/* The question and the visitor's four numbers */}
          <div>
            <Reveal>
              <h2 className="font-display t-section text-cream">{t.title}</h2>
              <p className="mt-4 max-w-md t-lead text-grey">{t.intro}</p>
            </Reveal>
            <Reveal className="mt-10">
              <Field label={t.fields.docs} help={t.fields.docsHelp} value={docs} min={1} max={500} step={1} onChange={setDocs} />
              <Field label={t.fields.minutes} value={minutes} min={0.5} max={60} step={0.5} onChange={setMinutes} />
              <Field label={t.fields.days} value={days} min={1} max={31} step={1} onChange={setDays} />
              <Field label={t.fields.rate} value={rate} min={5} max={150} step={1} onChange={setRate} />
            </Reveal>
          </div>

          {/* The answer: one figure, then the working behind it */}
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-3xl border border-cream/[0.1] bg-charcoal p-7 md:p-9" aria-live="polite">
              <p className="label-quiet">{t.results.year}</p>
              <p className="mt-3 font-display text-[clamp(3rem,6.2vw,4.75rem)] font-semibold leading-none tracking-[-0.045em] text-gold">
                <Rolling value={year} format={(n) => eur.format(n)} />
              </p>

              <dl className="mt-8 border-t border-dashed border-cream/20">
                <div className="flex items-baseline justify-between gap-6 border-b border-cream/[0.08] py-4">
                  <dt>
                    <span className="block text-[0.95rem] font-medium text-cream">{t.results.hours}</span>
                    <span className="mt-0.5 block font-mono text-xs text-cream/55">
                      {t.hoursWork(dec.format(docs), dec.format(minutes), days)}
                    </span>
                  </dt>
                  <dd className="shrink-0 font-display text-2xl font-semibold tabular-nums text-cream">
                    <Rolling value={hours} format={(n) => `${num.format(n)} ${t.hourUnit}`} />
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-6 border-b border-cream/[0.08] py-4">
                  <dt>
                    <span className="block text-[0.95rem] font-medium text-cream">{t.results.month}</span>
                    <span className="mt-0.5 block font-mono text-xs text-cream/55">
                      {t.monthWork(num.format(hours), eur.format(rate))}
                    </span>
                  </dt>
                  <dd className="shrink-0 font-display text-2xl font-semibold tabular-nums text-cream">
                    <Rolling value={month} format={(n) => eur.format(n)} />
                  </dd>
                </div>
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 py-4">
                  <dt className="text-[0.95rem] font-medium text-cream">{t.results.fte}</dt>
                  <dd className="shrink-0 font-display text-2xl font-semibold tabular-nums text-cream">
                    <Rolling value={fte} format={(n) => dec.format(n)} />
                  </dd>
                  {/* One block per full-time person; the last one fills part of the way. */}
                  <dd className="w-full">
                    <span className="mt-3 grid grid-cols-5 gap-1.5" aria-hidden="true">
                      {Array.from({ length: PEOPLE_SHOWN }, (_, i) => (
                        <span key={i} className="h-2 overflow-hidden rounded-full bg-cream/10">
                          <span
                            className="block h-full origin-left rounded-full bg-gold transition-transform duration-500 ease-out"
                            style={{ transform: `scaleX(${Math.min(1, Math.max(0, fte - i))})` }}
                          />
                        </span>
                      ))}
                    </span>
                    <span className="mt-2.5 block text-xs text-cream/55">{t.fteNote}</span>
                  </dd>
                </div>
              </dl>

              <p className="mt-2 text-sm leading-relaxed text-grey">{t.note}</p>
              <a
                href={brand.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-6 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-[0.9375rem] font-semibold text-obsidian transition-[background-color,transform] duration-200 hover:bg-gold-light active:scale-[0.98]"
              >
                {t.cta}
                <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">
                  →
                </span>
              </a>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
