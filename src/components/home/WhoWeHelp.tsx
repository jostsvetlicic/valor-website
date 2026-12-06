import Link from "next/link";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";
import { IconBuilding, IconBoat, IconCog } from "@/components/Icons";
import { industries } from "@/content/industries";
import { href, type Dict, type Locale } from "@/i18n";

const industryIcons = [IconBuilding, IconBoat, IconCog];

const copy: Dict<{ title: string; more: string; other: string; all: string }> = {
  en: {
    title: "We help businesses that run on messages and documents.",
    more: "See how it works",
    other: "Hospitality, or another business heavy on messages and documents? We probably fit too.",
    all: "All industries",
  },
  sl: {
    title: "Pomagamo podjetjem, ki delajo s sporočili in dokumenti.",
    more: "Poglejte, kako deluje",
    other: "Gostinstvo ali drugo podjetje z veliko sporočil in dokumentov? Verjetno ustrezate tudi vi.",
    all: "Vse panoge",
  },
};

/**
 * Who we help, on the page's light sheet: one sentence, then the three
 * industries, each with its one-line problem and a way in.
 */
export default function WhoWeHelp({ locale = "en" }: { locale?: Locale }) {
  const t = copy[locale];
  return (
    <Section id="who-we-help" tone="light" className="py-24 md:py-32">
      <Container>
        <Reveal>
          <h2 className="max-w-4xl font-display t-statement text-obsidian">{t.title}</h2>
        </Reveal>

        <RevealGroup as="ul" stagger={0.08} className="mt-12 grid gap-4 md:mt-16 lg:grid-cols-3 lg:gap-5">
          {industries.map(({ slug, copy: c }, i) => {
            const ind = c[locale];
            const Icon = industryIcons[i] ?? IconBuilding;
            return (
              <RevealItem as="li" key={slug} hoverLift className="h-full">
                <Link
                  href={href(locale, `/industries/${slug}`)}
                  className="group flex h-full flex-col rounded-[1.75rem] border border-obsidian/[0.12] bg-[#fcfaf6] p-7 transition-colors duration-300 hover:border-[#b08a2e] md:p-9"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-obsidian text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-obsidian">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-9 font-display text-2xl font-semibold leading-tight text-obsidian md:mt-12 md:text-[1.75rem]">
                    {ind.name}
                  </h3>
                  <p className="mt-3 text-[1.0625rem] leading-relaxed text-obsidian/70">{ind.tagline}</p>
                  <span className="mt-auto flex items-center gap-2 pt-9 text-[0.9375rem] font-semibold text-obsidian transition-colors group-hover:text-[#7a5d12]">
                    {t.more}
                    <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </Link>
              </RevealItem>
            );
          })}
        </RevealGroup>

        <Reveal as="p" className="mt-9 text-[1.0625rem] leading-relaxed text-obsidian/70">
          {t.other}{" "}
          <Link
            href={href(locale, "/industries")}
            className="font-semibold text-obsidian underline underline-offset-4 hover:text-[#7a5d12]"
          >
            {t.all}
          </Link>
        </Reveal>
      </Container>
    </Section>
  );
}
