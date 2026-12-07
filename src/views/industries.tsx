import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import HeroSequence from "@/components/hero/HeroSequence";
import CtaBand from "@/components/CtaBand";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";
import InView from "@/components/system/InView";
import IndustryPicture from "@/components/industries/pictures";
import IndustryDetail from "@/components/industries/IndustryDetail";
import OneOrder from "@/components/home/OneOrder";
import OneShipment from "@/components/story/OneShipment";
import OneSchedule from "@/components/story/OneSchedule";
import { brand } from "@/config/brand";
import { getIndustry, industries } from "@/content/industries";
import { href, type Dict, type Locale } from "@/i18n";
import { JsonLd, pageMetadata, seoMetadata, serviceSchema } from "@/lib/seo";
import { pageNames } from "@/content/seo";

const index: Dict<{
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: [string, string];
  intro: string;
  view: string;
  example: string;
  otherTitle: string;
  ctaTitle: string;
  cta: string;
  otherText: string;
  otherCta: string;
}> = {
  en: {
    metaTitle: "Industries",
    metaDescription:
      "VALOR builds document agents for wholesale and distribution, freight forwarding and customs, and metal, plastics and automotive suppliers. Connected to your ERP.",
    eyebrow: "Industries",
    title: ["Built for businesses that run on", "messages and documents."],
    intro:
      "Three industries where the same data is retyped every day. The same method in each: a one-week test, a pilot, then the project connected to your ERP.",
    view: "View industry",
    example: "Example data",
    otherTitle: "Hospitality and other businesses",
    ctaTitle: "Not sure where your company fits? Let's look at it together.",
    cta: "Book a discovery call",
    otherText: "If your team answers the same messages or retypes data from documents every day, the method applies to you too.",
    otherCta: "Talk to us",
  },
  sl: {
    metaTitle: "Panoge",
    metaDescription:
      "VALOR gradi agente za dokumente za veleprodajo in distribucijo, špedicijo in carino ter dobavitelje v kovinski, plastični in avtomobilski industriji. Povezane z vašim ERP.",
    eyebrow: "Panoge",
    title: ["Za podjetja, ki delajo s", "sporočili in dokumenti."],
    intro:
      "Tri panoge, kjer se isti podatki vsak dan pretipkavajo. Povsod ista metoda: tedenski test, pilot, nato projekt, povezan z vašim ERP.",
    view: "Poglej panogo",
    example: "Primer podatkov",
    otherTitle: "Gostinstvo in druga podjetja",
    ctaTitle: "Niste prepričani, kam sodite? Poglejmo skupaj.",
    cta: "Rezervirajte uvodni klic",
    otherText: "Če vaša ekipa vsak dan odgovarja na ista sporočila ali pretipkava podatke iz dokumentov, metoda velja tudi za vas.",
    otherCta: "Pogovorimo se",
  },
};

export function industriesMetadata(locale: Locale): Metadata {
  return seoMetadata(locale, "industries", "/industries");
}

export function IndustriesIndex({ locale }: { locale: Locale }) {
  const t = index[locale];
  return (
    <>
      {/* One screen: the sentence, then the three industries, each as a picture
          of its own document (the same example as the story on its page). */}
      <PageHero
        split
        crumbs={{ locale, items: [{ name: pageNames[locale].industries, path: "/industries" }] }}
        eyebrow={t.eyebrow}
        title={
          <>
            {t.title[0]} <span className="text-gold">{t.title[1]}</span>
          </>
        }
        intro={t.intro}
      >
        <RevealGroup as="ul" stagger={0.09} className="grid gap-5 lg:grid-cols-3">
          {industries.map(({ slug, copy }) => {
            const c = copy[locale];
            return (
              <RevealItem as="li" key={slug} hoverLift className="h-full">
                <Link
                  href={href(locale, `/industries/${slug}`)}
                  className="group flex h-full flex-col rounded-[1.75rem] border border-cream/[0.09] bg-charcoal p-3 transition-colors duration-300 hover:border-gold/70 md:flex-row md:items-stretch lg:flex-col"
                >
                  <InView amount={0.35} className="md:w-[46%] md:shrink-0 lg:w-auto">
                    <div className="sy-stage ip-stage">
                      <IndustryPicture slug={slug} locale={locale} />
                      <span className="sy-example">{t.example}</span>
                    </div>
                  </InView>
                  <div className="flex flex-1 flex-col px-4 pb-4 pt-6 md:justify-center md:px-8 md:py-6 lg:justify-start lg:px-5 lg:pb-5 lg:pt-7">
                    <h2 className="font-display text-2xl font-semibold leading-tight text-cream md:text-[1.625rem]">{c.name}</h2>
                    <p className="mt-3 text-[1.0625rem] leading-relaxed text-grey">{c.tagline}</p>
                    <span className="mt-7 inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-gold lg:mt-auto lg:pt-7">
                      {t.view}
                      <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                        →
                      </span>
                    </span>
                  </div>
                </Link>
              </RevealItem>
            );
          })}
        </RevealGroup>

        {/* Everyone else, in one line. */}
        <Reveal className="mt-5 flex flex-col gap-4 rounded-[1.5rem] border border-dashed border-cream/20 px-6 py-5 md:flex-row md:items-center md:justify-between md:gap-10 md:px-8">
          <p className="text-[1.0625rem] leading-relaxed text-grey">
            <strong className="font-semibold text-cream">{t.otherTitle}.</strong> {t.otherText}
          </p>
          <a
            href={brand.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex shrink-0 items-center gap-2 text-[0.9375rem] font-semibold text-gold"
          >
            {t.otherCta}
            <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>
          </a>
        </Reveal>
      </PageHero>

      <CtaBand title={t.ctaTitle} cta={t.cta} />
    </>
  );
}

const industryTitle: Dict<(short: string) => string> = {
  en: (short) => `AI Automation for ${short.replace(/\b(?!and\b|for\b)\w/g, (c) => c.toUpperCase())}`,
  sl: (short) => `AI avtomatizacija: ${short}`,
};
const industrySuffix: Dict<string> = {
  en: "VALOR builds document agents connected to your ERP.",
  sl: "VALOR gradi agente za dokumente, povezane z vašim ERP.",
};

export function industryMetadata(slug: string, locale: Locale): Metadata {
  const industry = getIndustry(slug);
  if (!industry) return {};
  const c = industry.copy[locale];
  return pageMetadata(locale, `/industries/${slug}`, {
    title: industryTitle[locale](c.shortName),
    description: `${c.tagline} ${industrySuffix[locale]}`,
  });
}

/** Each industry's own document, followed step by step (the same pattern as the order on the homepage). */
function industryStory(slug: string, locale: Locale) {
  if (slug === "wholesale-distribution") return <OneOrder locale={locale} id="story" />;
  if (slug === "freight-forwarding-customs") return <OneShipment locale={locale} />;
  if (slug === "manufacturing-suppliers") return <OneSchedule locale={locale} />;
  return null;
}

export function IndustryView({ slug, locale }: { slug: string; locale: Locale }) {
  const industry = getIndustry(slug);
  if (!industry) notFound();
  const c = industry.copy[locale];
  return (
    <>
      {/* The problem in one line, what we build for it, and the papers it covers. */}
      <PageHero
        eyebrow={c.name}
        title={c.tagline}
        intro={c.flagship}
        aside={<HeroSequence eyebrow={locale === "sl" ? "Dokumenti, ki jih obdelamo" : "Documents we handle"} items={c.documents} mode="docs" />}
        crumbs={{
          locale,
          items: [
            { name: pageNames[locale].industries, path: "/industries" },
            { name: c.shortName, path: `/industries/${slug}` },
          ],
        }}
      />
      <JsonLd
        data={serviceSchema(locale, {
          name: c.name,
          description: c.tagline,
          path: `/industries/${slug}`,
          serviceType: locale === "sl" ? "Avtomatizacija dokumentov z AI" : "AI document automation",
        })}
      />
      <IndustryDetail industry={c} slug={slug} pairs={industry.pairs} locale={locale} story={industryStory(slug, locale)} />
    </>
  );
}
