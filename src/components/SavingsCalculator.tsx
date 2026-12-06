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
/** Working days in a month, a fixed assumption stated under the result. */
const WORK_DAYS = 21;

const copy: Dict<{
  title: string;
  intro: string;
  fields: { docs: string; docsHelp: string; minutes: string; rate: string };
  year: string;
  hours: string;
  fte: string;
  note: string;
  cta: string;
}> = {
  en: {
    title: "What does retyping cost you today?",
    intro: "Put in your own numbers. Nothing is sent anywhere.",
    fields: {
      docs: "Documents per day",
      docsHelp: "Orders, invoices, delivery notes",
      minutes: "Minutes per document",
      rate: "Hourly cost of one employee",
    },
    year: "Cost per year",
    hours: "hours a month",
    fte: "full-time people",
    note: "Based on 21 working days and 160 working hours a month. The one-week test measures the real minutes on your documents.",
    cta: "Book a discovery call",
  },
  sl: {
    title: "Koliko vas danes stane pretipkavanje?",
    intro: "Vnesite svoje številke. Nič se ne pošlje nikamor.",
    fields: {
      docs: "Dokumentov na dan",
      docsHelp: "Naročila, računi, dobavnice",
      minutes: "Minut na dokument",
      rate: "Urna cena zaposlenega",
    },
    year: "Strošek na leto",
    hours: "ur na mesec",
    fte: "zaposlenih s polnim delovnim časom",
    note: "Ob 21 delovnih dneh in 160 delovnih urah na mesec. Tedenski test izmeri prave minute na vaših dokumentih.",
    cta: "Rezervirajte uvodni klic",
  },
};

type FieldProps = {
  label: string;
  help?: string;
  /** Shown before the value, e.g. the currency sign. */
  unit?: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
};

/** One input: the label, the value (typed or dragged) and a slider whose track fills up to the thumb. */
function Field({ label, help, unit, value, min, max, step, onChange }: FieldProps) {
  const id = useId();
  const clamp = (v: number) => Math.min(max, Math.max(min, Number.isFinite(v) ? v : min));
  const filled = ((value - min) / (max - min)) * 100;
  return (
    <div>
      {/* One height for every label, so the three sliders sit on one line. */}
      <div className="flex min-h-[3.25rem] items-end justify-between gap-4">
        <label htmlFor={id} className="text-base font-medium leading-snug text-cream">
          {label}
          {help && <span className="mt-1 block text-[0.8125rem] font-normal text-cream/65">{help}</span>}
        </label>
        <span className="flex shrink-0 items-baseline gap-1.5">
          {unit && <span className="font-display text-lg font-semibold text-cream/60">{unit}</span>}
          <input
            type="number"
            inputMode="decimal"
            aria-label={label}
            value={value}
            min={min}
            max={max}
            step={step}
            onChange={(e) => onChange(clamp(parseFloat(e.target.value)))}
            className="calc-num w-[4.75rem] rounded-lg border border-cream/15 bg-cream/[0.04] px-3 py-1.5 text-right font-display text-xl font-semibold tabular-nums text-cream outline-none transition-colors hover:border-cream/30 focus:border-gold"
          />
        </span>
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
        className="calc-range mt-5 w-full"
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
  const [rate, setRate] = useState(25);

  const hours = (docs * minutes * WORK_DAYS) / 60;
  const year = hours * rate * 12;
  const fte = hours / HOURS_PER_FTE_MONTH;

  const tag = locale === "sl" ? "sl-SI" : "en-GB";
  const eur = new Intl.NumberFormat(tag, { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
  const num = new Intl.NumberFormat(tag, { maximumFractionDigits: 0 });
  const dec = new Intl.NumberFormat(tag, { maximumFractionDigits: 1 });

  return (
    <section id={id} className="surface-void py-24 md:py-32">
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="font-display t-statement text-cream">{t.title}</h2>
          <p className="mt-4 t-lead text-grey">{t.intro}</p>
        </Reveal>

        <Reveal className="mx-auto mt-12 max-w-5xl md:mt-14">
          {/* The answer: one figure, and what it means in hours and people. */}
          <div className="text-center" aria-live="polite">
            <p className="label-quiet">{t.year}</p>
            <p className="mt-3 font-display text-[clamp(3.75rem,10vw,7.5rem)] font-semibold leading-none tracking-[-0.05em] text-gold">
              <Rolling value={year} format={(n) => eur.format(n)} />
            </p>
            <p className="mt-6 flex flex-wrap items-baseline justify-center gap-x-8 gap-y-2 text-lg text-cream/75">
              <span>
                <span className="font-display text-2xl font-semibold text-cream">
                  <Rolling value={hours} format={(n) => num.format(n)} />
                </span>{" "}
                {t.hours}
              </span>
              <span>
                <span className="font-display text-2xl font-semibold text-cream">
                  <Rolling value={fte} format={(n) => dec.format(n)} />
                </span>{" "}
                {t.fte}
              </span>
            </p>
          </div>

          {/* The visitor's three numbers */}
          <div className="mx-auto mt-12 grid max-w-xl gap-x-12 gap-y-9 border-t border-cream/[0.12] pt-10 md:mt-14 md:pt-12 lg:max-w-none lg:grid-cols-3">
            <Field label={t.fields.docs} help={t.fields.docsHelp} value={docs} min={1} max={500} step={1} onChange={setDocs} />
            <Field label={t.fields.minutes} value={minutes} min={0.5} max={60} step={0.5} onChange={setMinutes} />
            <Field label={t.fields.rate} unit="€" value={rate} min={5} max={150} step={1} onChange={setRate} />
          </div>

          <div className="mt-12 flex flex-col items-center gap-5 text-center">
            <a
              href={brand.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-[0.9375rem] font-semibold text-obsidian transition-[background-color,transform] duration-200 hover:bg-gold-light active:scale-[0.98]"
            >
              {t.cta}
              <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">
                →
              </span>
            </a>
            <p className="max-w-xl text-sm leading-relaxed text-cream/65">{t.note}</p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
