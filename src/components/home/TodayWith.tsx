import Link from "next/link";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";
import { IconShield } from "@/components/Icons";
import { href, type Dict, type Locale } from "@/i18n";

type Row = { name: string; today: string; valor: string };

const copy: Dict<{
  title: [string, string];
  today: string;
  valor: string;
  rows: Row[];
  approve: string;
  how: string;
}> = {
  en: {
    title: ["Your tools don't talk to each other.", "Your team fills the gap."],
    today: "Today",
    valor: "With VALOR",
    rows: [
      {
        name: "Orders",
        today: "Typed into the ERP line by line, from emails and PDFs.",
        valor: "Read and entered as a draft order in your ERP.",
      },
      {
        name: "Documents",
        today: "Invoices, delivery notes and customs papers compared by hand.",
        valor: "Checked against each other, with the differences flagged.",
      },
      {
        name: "Questions",
        today: "Where is my delivery? Did you get my payment? Answered one by one.",
        valor: "A reply drafted with the current status, ready to send.",
      },
    ],
    approve: "A person on your team approves everything. Nothing is sent without them.",
    how: "How it works, step by step",
  },
  sl: {
    title: ["Vaša orodja se med seboj ne pogovarjajo.", "Vrzel zapolnjuje vaša ekipa."],
    today: "Danes",
    valor: "Z VALOR",
    rows: [
      {
        name: "Naročila",
        today: "Iz e-pošte in PDF ročno vtipkana v ERP, vrstico za vrstico.",
        valor: "Prebrana in vnesena kot osnutek naročila v vaš ERP.",
      },
      {
        name: "Dokumenti",
        today: "Računi, dobavnice in carinski dokumenti, ročno primerjani med seboj.",
        valor: "Preverjeni med seboj, razlike so označene.",
      },
      {
        name: "Vprašanja",
        today: "Kje je moja dostava? Ste prejeli plačilo? Odgovori, napisani eden za drugim.",
        valor: "Odgovor s trenutnim stanjem je pripravljen za pošiljanje.",
      },
    ],
    approve: "Vse potrdi oseba iz vaše ekipe. Brez nje se nič ne pošlje.",
    how: "Kako deluje, korak za korakom",
  },
};

const COLS = "md:grid-cols-[22%_39%_39%]";
const colLabel = "text-xs font-semibold uppercase tracking-[0.16em]";

/**
 * The problem and the answer as one plain comparison: the three kinds of
 * work, how each is done today and how it is done with VALOR. The VALOR
 * column is the only raised surface, so the eye lands there.
 */
export default function TodayWith({ locale = "en" }: { locale?: Locale }) {
  const t = copy[locale];
  return (
    <Section id="problem" tone="base" className="pb-12 pt-24 md:pb-16 md:pt-32">
      <Container>
        <Reveal>
          <h2 className="max-w-6xl font-display t-statement text-cream">
            {t.title[0]} <span className="text-cream/50 md:block">{t.title[1]}</span>
          </h2>
        </Reveal>

        <div className="relative mt-12 md:mt-16">
          {/* The VALOR column, raised (wide screens). */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 hidden w-[39%] rounded-[1.75rem] bg-cream/[0.04] ring-1 ring-inset ring-gold/30 md:block"
          />
          {/* Column names. Each row repeats them for screen readers and phones. */}
          <div aria-hidden="true" className={`relative hidden md:grid ${COLS}`}>
            <span />
            <span className={`${colLabel} px-5 pb-6 pt-8 lg:px-8 text-cream/55`}>{t.today}</span>
            <span className={`${colLabel} px-5 pb-6 pt-8 lg:px-8 text-gold`}>{t.valor}</span>
          </div>

          <RevealGroup as="ul" stagger={0.09} className="relative">
            {t.rows.map((r) => (
              <RevealItem as="li" key={r.name} className={`grid gap-y-4 border-t border-cream/[0.12] py-8 md:gap-y-0 md:py-10 ${COLS}`}>
                <h3 className="font-display text-2xl font-semibold leading-tight text-cream md:text-[1.75rem]">{r.name}</h3>
                <p className="text-[1.0625rem] leading-relaxed text-cream/60 md:px-5 md:text-lg md:leading-relaxed lg:px-8">
                  <span className={`${colLabel} mb-1.5 block text-cream/55 md:sr-only`}>{t.today}</span>
                  {r.today}
                </p>
                <p className="rounded-2xl bg-cream/[0.04] p-4 text-[1.0625rem] leading-relaxed text-cream ring-1 ring-inset ring-gold/30 md:rounded-none md:bg-transparent md:px-5 md:py-0 md:text-lg md:leading-relaxed md:ring-0 lg:px-8">
                  <span className={`${colLabel} mb-1.5 block text-gold md:sr-only`}>{t.valor}</span>
                  <span className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-[0.3rem] flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-400/[0.16] text-emerald-400"
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" className="h-3 w-3">
                        <path d="m5 12.5 4.5 4.5L19 7.5" />
                      </svg>
                    </span>
                    <span>{r.valor}</span>
                  </span>
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>

        <Reveal className="mt-9 flex flex-wrap items-center justify-between gap-x-10 gap-y-4 md:mt-10">
          <p className="flex items-start gap-3 text-[1.0625rem] leading-relaxed text-cream/85">
            <IconShield className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
            {t.approve}
          </p>
          <Link
            href={href(locale, "/how-it-works")}
            className="group inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-medium text-gold transition-colors hover:text-gold-light"
          >
            {t.how}
            <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">
              →
            </span>
          </Link>
        </Reveal>
      </Container>
    </Section>
  );
}
