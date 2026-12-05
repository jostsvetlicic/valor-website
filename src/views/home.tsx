import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Hero from "@/components/home/Hero";
import { FEATURES } from "@/config/features";
import ChapterNav from "@/components/home/ChapterNav";
import TechStrip from "@/components/home/TechStrip";
import { demoVideo, type VideoConfig } from "@/config/media";
import type { Locale } from "@/i18n";
import { seoMetadata } from "@/lib/seo";

// Below-fold components, code-split into separate JS chunks so the
// initial bundle only contains what's visible above the fold.
const WelcomeFilm = dynamic(() => import("@/components/home/WelcomeFilm"));
const Problem = dynamic(() => import("@/components/home/Problem"));
const SavingsCalculator = dynamic(() => import("@/components/SavingsCalculator"));
const HomeVideo = dynamic(() => import("@/components/home/HomeVideo"));
const WhoWeHelp = dynamic(() => import("@/components/home/WhoWeHelp"));
const GlobeSection = dynamic(() => import("@/components/home/GlobeSection"));
const CaseStudies = dynamic(() => import("@/components/home/CaseStudies"));
const References = dynamic(() => import("@/components/home/References"));
const QuickAnswers = dynamic(() => import("@/components/home/QuickAnswers"));
const PartnerCases = dynamic(() => import("@/components/home/PartnerCases"));
const Team = dynamic(() => import("@/components/home/Team"));
const Faq = dynamic(() => import("@/components/home/Faq"));
const ClosingCta = dynamic(() => import("@/components/home/ClosingCta"));

const hasSource = (v: VideoConfig) => (v.mode === "loom" ? !!v.loomUrl : !!v.mp4);

export function homeMetadata(locale: Locale): Metadata {
  return seoMetadata(locale, "home", "/");
}

export function HomeView({ locale }: { locale: Locale }) {
  // The page reads as one story (see ChapterNav for its chapters): what we
  // do, the problem and how it is handled, who it fits, what it costs today,
  // proof, people, questions, booking.
  return (
    <>
      <ChapterNav locale={locale} />

      {/* Nav and footer live in the layouts. The hero shows the system at
          work and ends with the client names. */}
      <Hero locale={locale} />

      {/* Partners and platforms we work with: moving logo strip. (A separate "Official
          partners" strip, components/home/OfficialPartners, can be added here
          once a written partnership exists.) */}
      <TechStrip locale={locale} />

      {/* Welcome video, right after the logos. */}
      {FEATURES.welcomeFilm && <WelcomeFilm locale={locale} />}

      {/* The problem and how VALOR handles it: the example inbox switches
          itself to "With VALOR", then the three steps (read, draft, approve). */}
      <Problem locale={locale} />

      {/* Who we help: the industries, plus the "Is this you?" check.
          (The service list lives on /services: everything is custom, so the
          homepage shows the problem, the answer and the fit instead.) */}
      <WhoWeHelp locale={locale} />

      {/* What manual work costs today, from the visitor's own numbers. */}
      <SavingsCalculator locale={locale} />

      {/* Demo video appears once it has a real source in config/media.ts. */}
      {hasSource(demoVideo) && (
        <HomeVideo id="demo" label={locale === "sl" ? "Poglejte v praksi" : "See it in action"} video={demoVideo} />
      )}

      {/* Proof: globe + verified numbers, then measured case studies
          (hidden until one is verified) and references (off until
          FEATURES.references is on). */}
      <GlobeSection locale={locale} />
      <CaseStudies locale={locale} />
      {/* Matteo Caruso's case studies, credited to him. */}
      <PartnerCases locale={locale} />
      <References />

      {/* Team */}
      <Team locale={locale} />

      {/* Questions: four short video answers from the pre-call set with
          Matteo, then the written FAQ. */}
      <QuickAnswers locale={locale} />
      <Faq locale={locale} />

      {/* Start: what happens after you book (the five process steps) and
          the booking button (#book). */}
      <ClosingCta locale={locale} />
    </>
  );
}
