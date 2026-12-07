import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import CtaBand from "@/components/CtaBand";
import { IconCalendar, IconChat, IconDocument, IconMail, IconPayment, IconShield, IconWorkflow } from "@/components/Icons";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";
import SavingsCalculator from "@/components/SavingsCalculator";
import InView from "@/components/system/InView";
import RulePicture, { RULES } from "@/components/system/RulePicture";
import type { IndustryCopy } from "@/content/industries";
import type { Dict, Locale } from "@/i18n";
import { clsx } from "@/lib/clsx";

const labels: Dict<{
  build: string;
  changes: string;
  today: string;
  withValor: string;
  how: string;
  /** One word for each line of "how we work", in the same order as the lines. */
  howWords: [string, string, string];
  ctaTitle: string;
  cta: string;
}> = {
  en: {
    build: "What we build.",
    changes: "What changes.",
    today: "Today",
    withValor: "With VALOR",
    how: "How we work.",
    howWords: ["Measured.", "Approved.", "Logged."],
    ctaTitle: "Let's map where the manual work is.",
    cta: "Book a discovery call",
  },
  sl: {
    build: "Kaj zgradimo.",
    changes: "Kaj se spremeni.",
    today: "Danes",
    withValor: "Z VALOR",
    how: "Kako delamo.",
    howWords: ["Izmerjeno.", "Odobreno.", "Zabeleženo."],
    ctaTitle: "Poiščimo, kje je ročno delo.",
    cta: "Rezervirajte uvodni klic",
  },
};

type Icon = (props: { className?: string }) => React.ReactNode;

/** One icon per line of `whatWeDo`, in the same order as the lines. */
const BUILD_ICONS: Record<string, Icon[]> = {
  "wholesale-distribution": [IconDocument, IconShield, IconMail, IconChat, IconPayment],
  "freight-forwarding-customs": [IconDocument, IconWorkflow, IconShield, IconChat, IconPayment],
  "manufacturing-suppliers": [IconDocument, IconCalendar, IconShield, IconMail, IconChat],
};

function Tick({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

/**
 * The body of an industry page, one idea per section, each in its own form:
 * the industry's own document followed step by step (the story), what we
 * build as five tiles, what changes as today against with VALOR, how we work
 * as three small pictures, what the manual work costs today, and the call.
 * The documents we handle are listed in the page hero (see views/industries).
 */
export default function IndustryDetail({
  industry,
  slug,
  pairs,
  locale = "en",
  story,
}: {
  industry: IndustryCopy;
  slug: string;
  /** [index in pains, index in outcomes]: each outcome next to the pain it answers. */
  pairs: [number, number][];
  locale?: Locale;
  /** This industry's scroll story, shown first. */
  story?: React.ReactNode;
}) {
  const t = labels[locale];
  const icons = BUILD_ICONS[slug] ?? [];
  return (
    <>
      {story}

      {/* What we build: the deliverables as tiles on the light sheet, the main one in black. */}
      <Section tone="light" className="py-24 md:py-32">
        <Container>
          <Reveal>
            <h2 className="font-display t-statement text-obsidian">{t.build}</h2>
          </Reveal>
          <RevealGroup as="ol" stagger={0.07} className="mt-10 grid gap-4 md:mt-14 md:grid-cols-2 lg:grid-cols-6">
            {industry.whatWeDo.map((item, i) => {
              const Icon = icons[i] ?? IconDocument;
              const first = i === 0;
              return (
                <RevealItem
                  as="li"
                  key={item}
                  hoverLift
                  className={clsx("h-full", i < 2 ? "lg:col-span-3" : "lg:col-span-2", i === 4 && "md:col-span-2")}
                >
                  <div
                    className={clsx(
                      "flex h-full flex-col rounded-[1.5rem] border p-6 md:p-8",
                      first ? "border-obsidian bg-obsidian" : "border-obsidian/[0.12] bg-[#fcfaf6]"
                    )}
                  >
                    <span
                      className={clsx(
                        "flex h-12 w-12 items-center justify-center rounded-2xl",
                        first ? "bg-gold text-obsidian" : "bg-obsidian text-gold"
                      )}
                    >
                      <Icon className="h-6 w-6" />
                    </span>
                    <p
                      className={clsx(
                        "mt-8 font-display font-medium leading-snug md:mt-10",
                        i < 2 ? "text-xl md:text-2xl" : "text-lg md:text-xl",
                        first ? "text-cream" : "text-obsidian"
                      )}
                    >
                      {item}
                    </p>
                  </div>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </Container>
      </Section>

      {/* What changes: each outcome next to the manual step it replaces. */}
      <Section tone="base" className="py-24 md:py-32">
        <Container>
          <Reveal>
            <h2 className="font-display t-statement text-cream">{t.changes}</h2>
          </Reveal>
          <div className="mt-10 md:mt-14">
            <div aria-hidden="true" className="hidden pb-4 md:grid md:grid-cols-[1fr_3rem_1.15fr] md:gap-4">
              <p className="flex items-center gap-2.5 pl-1 text-[0.8125rem] font-semibold uppercase tracking-[0.14em] text-[#f2a33a]">
                <span className="h-2 w-2 rounded-full bg-[#f2a33a]" />
                {t.today}
              </p>
              <span />
              <p className="flex items-center gap-2.5 pl-1 text-[0.8125rem] font-semibold uppercase tracking-[0.14em] text-[#34d399]">
                <span className="h-2 w-2 rounded-full bg-[#34d399]" />
                {t.withValor}
              </p>
            </div>
            <RevealGroup as="ul" stagger={0.09} className="grid gap-6 md:gap-4">
              {pairs.map(([pain, outcome]) => (
                <RevealItem as="li" key={outcome} className="grid items-stretch gap-2 md:grid-cols-[1fr_3rem_1.15fr] md:gap-4">
                  <div className="flex flex-col justify-center rounded-[1.25rem] border border-dashed border-cream/20 px-6 py-5 md:px-7 md:py-6">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#f2a33a] md:hidden">{t.today}</p>
                    <p className="text-lg leading-snug text-cream/65 md:text-xl">{industry.pains[pain]}</p>
                  </div>
                  <span aria-hidden="true" className="flex items-center justify-center text-2xl text-gold max-md:rotate-90 max-md:py-0.5">
                    →
                  </span>
                  <div className="flex flex-col justify-center rounded-[1.25rem] border border-[#34d399]/35 bg-[#34d399]/[0.07] px-6 py-5 md:px-7 md:py-6">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#34d399] md:hidden">{t.withValor}</p>
                    <p className="flex gap-3.5 font-display text-xl font-semibold leading-snug text-cream md:text-2xl">
                      <Tick className="mt-[0.2em] h-[1em] w-[1em] shrink-0 text-[#34d399]" />
                      <span className="text-balance">{industry.outcomes[outcome]}</span>
                    </p>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </Container>
      </Section>

      {/* How we work: the test, the approval and the log, each with its picture. */}
      <Section tone="panel" className="py-24 md:py-32">
        <Container>
          <Reveal>
            <h2 className="font-display t-statement text-cream">{t.how}</h2>
          </Reveal>
          <RevealGroup as="ol" stagger={0.09} className="mt-10 grid gap-5 md:mt-14 md:grid-cols-3">
            {industry.howWeDoIt.map((line, i) => (
              <RevealItem as="li" key={line} className="h-full">
                <div className="flex h-full flex-col rounded-[1.75rem] border border-cream/[0.08] bg-charcoal p-3">
                  <InView amount={0.5}>
                    <RulePicture rule={RULES[i] ?? "measured"} locale={locale} />
                  </InView>
                  <div className="px-4 pb-5 pt-6 md:px-5">
                    <h3 className="font-display t-subhead text-cream">{t.howWords[i]}</h3>
                    <p className="mt-3 text-[1.0625rem] leading-relaxed text-grey">{line}</p>
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* What it costs today */}
      <SavingsCalculator locale={locale} />

      {/* Closing CTA */}
      <CtaBand title={t.ctaTitle} cta={t.cta} />
    </>
  );
}
