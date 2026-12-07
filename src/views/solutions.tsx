import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import HeroParticles from "@/components/home/HeroParticles";
import { Reveal } from "@/components/Reveal";
import { BookCallButton } from "@/components/Button";
import InView from "@/components/system/InView";
import { STEP_AT, SystemPicture } from "@/components/solutions/systems";
import { FEATURES, REFERENCES_PREVIEW_ONLY } from "@/config/features";
import { readingGuideByLocale, solutionsByLocale, type Solution } from "@/content/solutions";
import { systemCopy } from "@/content/solutionSystems";
import { type Dict, type Locale } from "@/i18n";
import { breadcrumbSchema, JsonLd, seoMetadata } from "@/lib/seo";
import { pageNames } from "@/content/seo";

type Ui = {
  kicker: string;
  h1: [string, string];
  intro: string;
  note: string;
  indexAria: string;
  shortNames: Record<string, string>;
  guide: string;
  pain: string;
  result: string;
  options: string;
  automatic: string;
  approve: string;
  bestFit: string;
  reference: string;
  previewOnly: string;
  previewOnlyHint: string;
  stepsAria: string;
  details: string;
  closingTitle: [string, string];
  closingText: string;
  cta: string;
  disclaimer: string;
};

const ui: Dict<Ui> = {
  en: {
    kicker: "Practical AI to accelerate your business",
    h1: ["Less manual work.", "More time for creation of the added value."],
    intro:
      "VALOR builds focused AI systems around the specific places where a business loses time, clients, or control. We start with one problem. We show a measurable result before expanding.",
    note: "One painful workflow first. A result before we go further.",
    indexAria: "Solutions",
    shortNames: {
      sales: "Sales Engine",
      market: "Market Intelligence",
      brain: "Company Brain",
      analytics: "Business Analytics",
      service: "Customer Service",
      dealer: "Car Dealer 360",
    },
    guide: "Every solution answers four questions",
    pain: "Pain",
    result: "Result",
    options: "Options in daily use",
    automatic: "Fully automatic",
    approve: "You approve",
    bestFit: "Best fit",
    reference: "Reference",
    previewOnly: "Preview only",
    previewOnlyHint: "Shown on the preview for review. Not on the live site until confirmed.",
    stepsAria: "How it works, in four steps",
    details: "The full description",
    closingTitle: ["Start with the workflow that", "hurts most."],
    closingText:
      "We map the current process, connect the systems already in use, and launch a controlled first scope. Safe routine work becomes automatic; important decisions stay with the people who own them.",
    cta: "Book a discovery call",
    disclaimer: "Illustrative options are not presented as completed client scope.",
  },
  sl: {
    kicker: "Praktični AI za pospeševanje vašega poslovanja",
    h1: ["Manj ročnega dela.", "Več časa za ustvarjanje dodane vrednosti."],
    intro:
      "VALOR gradi osredotočene AI sisteme za tista mesta, kjer podjetje izgublja čas, stranke ali nadzor. Začnemo z enim problemom. Preden razširimo, pokažemo izmerljiv rezultat.",
    note: "Najprej en boleč postopek. Izmerljiv rezultat, preden gremo naprej.",
    indexAria: "Rešitve",
    shortNames: {
      sales: "Prodajni motor",
      market: "Tržni radar",
      brain: "Možgani podjetja",
      analytics: "Poslovna analitika",
      service: "Podpora strankam",
      dealer: "Avtohiša 360",
    },
    guide: "Vsaka rešitev odgovori na štiri vprašanja",
    pain: "Bolečina",
    result: "Rezultat",
    options: "Opcije v vsakodnevni uporabi",
    automatic: "Popolnoma samodejno",
    approve: "Vi odobrite",
    bestFit: "Najbolj primerno za",
    reference: "Referenca",
    previewOnly: "Samo predogled",
    previewOnlyHint: "Prikazano v predogledu za pregled. Na objavljeni strani šele po potrditvi.",
    stepsAria: "Kako deluje, v štirih korakih",
    details: "Celoten opis",
    closingTitle: ["Začnemo s postopkom, ki", "boli najbolj."],
    closingText:
      "Preslikamo obstoječi proces, povežemo sisteme, ki jih že uporabljate, in zaženemo nadzorovan prvi obseg. Varno rutinsko delo postane samodejno; pomembne odločitve ostanejo pri ljudeh, ki so zanje odgovorni.",
    cta: "Rezervirajte uvodni klic",
    disclaimer: "Ponazoritvene opcije niso predstavljene kot zaključen obseg dela za stranke.",
  },
};

export function solutionsMetadata(locale: Locale): Metadata {
  return seoMetadata(locale, "solutions", "/solutions");
}

const LABEL = "text-xs font-semibold uppercase tracking-[0.16em]";

/** Text colours for a solution on a dark section and on the cream sheet. */
const INK = {
  dark: {
    head: "text-cream",
    text: "text-cream/80",
    soft: "text-cream/55",
    gold: "text-gold",
    line: "border-cream/[0.12]",
    chip: "border-cream/15 text-cream/80",
    number: "border border-gold/50 bg-obsidian text-gold",
    refCard: "border-gold/25 bg-gold/[0.05]",
    refChip: "bg-gold/15 text-gold",
    previewChip: "border-cream/30 text-cream/60",
    track: "bg-cream/[0.12]",
  },
  light: {
    head: "text-obsidian",
    text: "text-obsidian/75",
    soft: "text-obsidian/55",
    gold: "text-[#7a5d12]",
    line: "border-obsidian/[0.12]",
    chip: "border-obsidian/15 text-obsidian/75",
    number: "bg-obsidian text-gold",
    refCard: "border-obsidian/10 bg-[#fcfaf6]",
    refChip: "bg-obsidian text-gold",
    previewChip: "border-obsidian/30 text-obsidian/60",
    track: "bg-obsidian/[0.12]",
  },
} as const;

/** A small line drawing for each system, used in the index under the page heading. */
function Glyph({ id, className }: { id: string; className?: string }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true,
  };
  switch (id) {
    case "sales":
      return (
        <svg {...common}>
          <path d="M4 5h16l-6.2 7.2V18l-3.6 1.8v-7.6z" />
        </svg>
      );
    case "market":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8.5" />
          <circle cx="12" cy="12" r="4.2" />
          <path d="M12 12l5.6-5.6" />
          <circle cx="16.4" cy="14.6" r="0.9" fill="currentColor" stroke="none" />
        </svg>
      );
    case "brain":
      return (
        <svg {...common}>
          <path d="M7 3.5h7.5L18 7v13.5H7z" />
          <path d="M14.5 3.5V7H18" />
          <path d="M9.8 13.6l1.7 1.7 3.2-3.6" />
        </svg>
      );
    case "analytics":
      return (
        <svg {...common}>
          <path d="M4 20h16" />
          <path d="M7 20v-6M12 20V6M17 20v-9" />
        </svg>
      );
    case "service":
      return (
        <svg {...common}>
          <path d="M5 5.5h14a1.5 1.5 0 0 1 1.5 1.5v7a1.5 1.5 0 0 1-1.5 1.5H9.5L5.5 19v-3.5H5A1.5 1.5 0 0 1 3.5 14V7A1.5 1.5 0 0 1 5 5.5z" />
          <path d="M8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8.5" />
          <circle cx="12" cy="12" r="2.4" />
          <path d="M12 3.5v6.1M4.7 16.2l5.2-3M19.3 16.2l-5.2-3" />
        </svg>
      );
  }
}

function TickMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

/**
 * One solution: its name with the pain and the result in one line each, the
 * picture of the system with its four steps, then what to measure and what
 * stays with the client. The long description sits folded under it.
 */
function SolutionBlock({ s, t, index, locale }: { s: Solution; t: Ui; index: number; locale: Locale }) {
  const light = index % 2 === 1;
  const ink = light ? INK.light : INK.dark;
  const ref = FEATURES.solutionReferences ? s.reference : undefined;
  const number = String(index + 1).padStart(2, "0");
  const theme = s.kicker.split(" · ")[1] ?? s.kicker;
  const item = `flex gap-3 text-[0.9375rem] leading-snug ${ink.text}`;

  return (
    <Section id={s.id} tone={light ? "light" : index % 4 === 0 ? "void" : "base"} className="py-20 md:py-28">
      <Container>
        {/* What it is: the name, then the pain and the result in one line each. */}
        <Reveal className="grid gap-9 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="flex items-center gap-3">
              <span className={`flex h-9 min-w-9 items-center justify-center rounded-full px-2 font-mono text-xs font-semibold ${ink.number}`}>{number}</span>
              <span className="eyebrow">{theme}</span>
            </p>
            <h2 className={`mt-5 font-display t-statement ${ink.head}`}>{s.name}</h2>
            {!ref && s.summary && <p className={`mt-5 max-w-md text-[1.0625rem] leading-relaxed ${ink.text}`}>{s.summary}</p>}
            {ref && (
              <div className={`mt-7 max-w-md rounded-2xl border p-5 ${ink.refCard}`}>
                <p className="flex flex-wrap items-center gap-2.5">
                  <span className={`${LABEL} ${ink.soft}`}>{t.reference}</span>
                  <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${ink.refChip}`}>{ref.status}</span>
                  {REFERENCES_PREVIEW_ONLY && (
                    <span title={t.previewOnlyHint} className={`rounded-full border border-dashed px-2.5 py-1 text-xs ${ink.previewChip}`}>
                      {t.previewOnly}
                    </span>
                  )}
                </p>
                <p className={`mt-3 font-display text-lg font-semibold leading-snug ${ink.head}`}>{ref.client}</p>
                <p className={`mt-1.5 text-[0.9375rem] leading-relaxed ${ink.text}`}>{ref.text}</p>
              </div>
            )}
          </div>
          <dl className="lg:col-span-7 lg:pt-1.5">
            <div className={`border-t pt-5 ${ink.line}`}>
              <dt className={`${LABEL} ${ink.soft}`}>{t.pain}</dt>
              <dd className={`mt-2 text-lg leading-snug md:text-xl ${ink.text}`}>{s.before}</dd>
            </div>
            <div className={`mt-6 border-t pt-5 ${ink.line}`}>
              <dt className={`${LABEL} ${ink.gold}`}>{t.result}</dt>
              <dd className={`mt-2 font-display text-2xl font-semibold leading-snug md:text-[1.75rem] ${ink.head}`}>{s.after}</dd>
            </div>
          </dl>
        </Reveal>

        {/* The system itself, and the four steps it runs through. */}
        <InView className="mt-10 md:mt-14">
          <div className="sy-stage">
            <div className="sy-view">
              <SystemPicture id={s.id} locale={locale} />
            </div>
            <span className="sy-example">{systemCopy[locale].example}</span>
          </div>
          <div className="relative mt-7 md:mt-9">
            <span
              aria-hidden="true"
              className={`absolute left-4 top-4 hidden h-px lg:block ${ink.track}`}
              style={{ right: "calc((100% - 4.5rem) / 4 - 1rem)" }}
            >
              <i className="sy-steps-fill absolute inset-0 bg-gold" />
            </span>
            <ol aria-label={t.stepsAria} className="relative grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
              {s.steps.map((step, i) => (
                <li key={step.title} className="sy-step flex gap-3.5 lg:block" style={{ "--d": STEP_AT[i] ?? 0 } as CSSProperties}>
                  <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-mono text-xs font-semibold ${ink.number}`}>{i + 1}</span>
                  <span className="block lg:mt-3.5 lg:pr-4">
                    <span className={`block font-display text-lg font-semibold leading-tight ${ink.head}`}>{step.title}</span>
                    <span className={`mt-1 block text-[0.9375rem] leading-snug ${ink.text}`}>{step.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </InView>

        {/* What to measure, and what stays with the client. */}
        <div className={`mt-12 grid gap-10 border-t pt-10 md:mt-14 lg:grid-cols-3 lg:gap-12 ${ink.line}`}>
          <Reveal>
            <p className={`${LABEL} ${ink.soft}`}>{ref?.savingsLabel ?? s.savingsLabel}</p>
            <ul className="mt-4 space-y-3">
              {s.savings.map((x) => (
                <li key={x} className={item}>
                  <TickMark className={`mt-0.5 h-4 w-4 shrink-0 ${ink.gold}`} />
                  {x}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.06} className="lg:col-span-2">
            <p className={`${LABEL} ${ink.soft}`}>{t.options}</p>
            <div className="mt-4 grid gap-8 sm:grid-cols-2 lg:gap-12">
              <div>
                <p className={`flex items-center gap-2.5 text-[0.9375rem] font-semibold ${ink.head}`}>
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-500" />
                  {t.automatic}
                </p>
                <ul className="mt-3 space-y-2.5">
                  {s.automatic.map((x) => (
                    <li key={x} className={item}>
                      <span aria-hidden="true" className="mt-[0.5em] h-1 w-1 shrink-0 rounded-full bg-emerald-500" />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className={`flex items-center gap-2.5 text-[0.9375rem] font-semibold ${ink.head}`}>
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-gold" />
                  {t.approve}
                </p>
                <ul className="mt-3 space-y-2.5">
                  {s.approve.map((x) => (
                    <li key={x} className={item}>
                      <span aria-hidden="true" className="mt-[0.5em] h-1 w-1 shrink-0 rounded-full bg-gold" />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-10 flex flex-wrap items-center gap-2">
          <span className={`mr-2 ${LABEL} ${ink.soft}`}>{t.bestFit}</span>
          {s.bestFit.map((c) => (
            <span key={c} className={`rounded-full border px-3 py-1.5 text-sm ${ink.chip}`}>
              {c}
            </span>
          ))}
        </Reveal>

        {/* The long description, for those who want to read it. */}
        <details className={`group mt-8 border-t ${ink.line}`}>
          <summary
            className={`flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-[0.9375rem] font-semibold [&::-webkit-details-marker]:hidden ${ink.head}`}
          >
            {t.details}
            <span
              aria-hidden="true"
              className={`flex h-8 w-8 items-center justify-center rounded-full border text-lg leading-none transition-transform duration-300 group-open:rotate-45 ${ink.chip}`}
            >
              +
            </span>
          </summary>
          <div className="grid gap-8 pb-6 md:grid-cols-2 md:gap-12">
            <div>
              <p className={`${LABEL} ${ink.soft}`}>{t.pain}</p>
              <p className={`mt-3 font-display text-lg font-semibold leading-snug ${ink.head}`}>{s.pain.headline}</p>
              <p className={`mt-3 text-[0.9375rem] leading-relaxed ${ink.text}`}>{s.pain.body}</p>
            </div>
            <div>
              <p className={`${LABEL} ${ink.gold}`}>{t.result}</p>
              <p className={`mt-3 font-display text-lg font-semibold leading-snug ${ink.head}`}>{s.result.headline}</p>
              <p className={`mt-3 text-[0.9375rem] leading-relaxed ${ink.text}`}>{s.result.body}</p>
            </div>
            <p className={`text-sm leading-relaxed md:col-span-2 ${ink.soft}`}>
              {ref?.note ? `${ref.note} ` : ""}
              {s.savingsNote}
            </p>
          </div>
        </details>
      </Container>
    </Section>
  );
}

export function SolutionsView({ locale = "en" }: { locale?: Locale }) {
  const t = ui[locale];
  const solutions = solutionsByLocale[locale];
  const readingGuide = readingGuideByLocale[locale];
  return (
    <>
      <JsonLd data={breadcrumbSchema(locale, [{ name: pageNames[locale].solutions, path: "/solutions" }])} />

      {/* Hero: the promise on the left, the six systems as a way in on the right. */}
      <section className="surface-warm relative isolate pb-14 pt-36 md:pb-20 md:pt-44">
        <HeroParticles />
        <Container className="relative">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div className="enter">
              <p className="eyebrow">{t.kicker}</p>
              <h1 className="mt-5 font-display t-page text-cream">
                {t.h1[0]}
                <br />
                <span className="text-gold">{t.h1[1]}</span>
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-grey">{t.intro}</p>
              <p className="mt-6 border-l-2 border-gold pl-4 text-[0.9375rem] font-medium text-cream">{t.note}</p>
            </div>

            <nav aria-label={t.indexAria} className="enter" style={{ "--enter-delay": "150ms" } as CSSProperties}>
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
                {solutions.map((s, i) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="group flex h-full flex-col rounded-2xl border border-cream/10 bg-charcoal/85 p-4 transition-colors duration-300 hover:border-gold/70 md:p-5"
                    >
                      <span className="flex items-center justify-between">
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold/35 text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-obsidian">
                          <Glyph id={s.id} className="h-5 w-5" />
                        </span>
                        <span className="font-mono text-xs text-cream/45">{String(i + 1).padStart(2, "0")}</span>
                      </span>
                      <span className="mt-5 font-display text-[1.0625rem] font-semibold leading-snug text-cream">{t.shortNames[s.id] ?? s.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* The four questions every solution below answers, in the same order. */}
          <Reveal className="mt-14 border-t border-cream/10 pt-8 md:mt-20">
            <p className="label-quiet">{t.guide}</p>
            <ol className="mt-5 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
              {readingGuide.map((g, i) => (
                <li key={g.title}>
                  <p className="flex items-baseline gap-2.5 font-display text-lg font-semibold text-cream">
                    <span className="font-mono text-xs font-medium text-gold">{String(i + 1).padStart(2, "0")}</span>
                    {g.title}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-cream/65">{g.text}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </Container>
      </section>

      {solutions.map((s, i) => (
        <SolutionBlock key={s.id} s={s} t={t} index={i} locale={locale} />
      ))}

      {/* Closing */}
      <section className="surface-warm border-t border-gold/20 py-24 md:py-32">
        <Container>
          <Reveal className="mx-auto max-w-3xl text-center">
            <h2 className="font-display t-statement text-cream">
              {t.closingTitle[0]} <span className="text-gold">{t.closingTitle[1]}</span>
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-grey">{t.closingText}</p>
            <div className="mt-10 flex justify-center">
              <BookCallButton label={t.cta} />
            </div>
            <p className="mx-auto mt-10 max-w-xl text-xs leading-relaxed text-grey">{t.disclaimer}</p>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
