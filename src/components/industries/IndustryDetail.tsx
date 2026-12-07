import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import CtaBand from "@/components/CtaBand";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";
import SavingsCalculator from "@/components/SavingsCalculator";
import type { IndustryCopy } from "@/content/industries";
import type { Dict, Locale } from "@/i18n";

const labels: Dict<{
  build: string;
  changes: string;
  how: string;
  /** One word for each line of "how we work", in the same order as the lines. */
  howWords: [string, string, string];
  ctaTitle: string;
  cta: string;
}> = {
  en: {
    build: "What we build.",
    changes: "What changes.",
    how: "How we work.",
    howWords: ["Measured.", "Approved.", "Logged."],
    ctaTitle: "Let's map where the manual work is.",
    cta: "Book a discovery call",
  },
  sl: {
    build: "Kaj zgradimo.",
    changes: "Kaj se spremeni.",
    how: "Kako delamo.",
    howWords: ["Izmerjeno.", "Odobreno.", "Zabeleženo."],
    ctaTitle: "Poiščimo, kje je ročno delo.",
    cta: "Rezervirajte uvodni klic",
  },
};

/**
 * The body of an industry page, one idea per section: the industry's own
 * document followed step by step (the story), what we build, what changes,
 * how we work, what the manual work costs today, and the call. The documents
 * we handle are listed in the page hero (see views/industries).
 */
export default function IndustryDetail({
  industry,
  locale = "en",
  story,
}: {
  industry: IndustryCopy;
  locale?: Locale;
  /** This industry's scroll story, shown first. */
  story?: React.ReactNode;
}) {
  const t = labels[locale];
  return (
    <>
      {story}

      {/* What we build: the deliverables, on the light sheet. */}
      <Section tone="light" className="py-24 md:py-32">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* On wide screens the heading stays next to the list while it scrolls. */}
            <div className="lg:col-span-5">
              <Reveal className="lg:sticky lg:top-32">
                <h2 className="font-display t-statement text-obsidian">{t.build}</h2>
              </Reveal>
            </div>
            <RevealGroup as="ol" stagger={0.07} className="lg:col-span-7">
              {industry.whatWeDo.map((item, i) => (
                <RevealItem
                  as="li"
                  key={item}
                  className="flex items-baseline gap-5 border-t border-obsidian/15 py-6 first:border-t-0 first:pt-0 last:pb-0 md:gap-8 md:py-7"
                >
                  <span aria-hidden="true" className="w-7 shrink-0 font-mono text-sm font-semibold tabular-nums text-[#7a5d12]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-xl font-medium leading-snug text-obsidian md:text-2xl">{item}</span>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </Container>
      </Section>

      {/* What changes: three statements, large enough to read in passing. */}
      <Section tone="base" className="py-24 md:py-32">
        <Container>
          <Reveal>
            <h2 className="font-display t-statement text-cream">{t.changes}</h2>
          </Reveal>
          <RevealGroup as="ul" stagger={0.09} className="mt-10 md:mt-14">
            {industry.outcomes.map((o) => (
              <RevealItem as="li" key={o} className="flex items-baseline gap-4 border-t border-cream/[0.12] py-7 md:gap-7 md:py-9">
                <span aria-hidden="true" className="shrink-0 font-display text-2xl text-gold md:text-[2rem]">
                  →
                </span>
                <span className="font-display text-[1.625rem] font-semibold leading-[1.15] tracking-[-0.025em] text-cream text-balance md:text-[2rem] lg:text-[2.25rem]">
                  {o}
                </span>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* How we work: the test, the approval and the log. */}
      <Section tone="panel" className="py-24 md:py-32">
        <Container>
          <Reveal>
            <h2 className="font-display t-statement text-cream">{t.how}</h2>
          </Reveal>
          <RevealGroup as="ol" stagger={0.09} className="mt-10 grid gap-10 md:mt-14 md:grid-cols-3 md:gap-8 lg:gap-12">
            {industry.howWeDoIt.map((line, i) => (
              <RevealItem as="li" key={line} className="border-t border-gold/45 pt-6">
                <h3 className="font-display t-subhead text-cream">{t.howWords[i]}</h3>
                <p className="mt-3 t-lead text-grey">{line}</p>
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
