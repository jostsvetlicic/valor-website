import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Hero from "@/components/home/Hero";
import { FEATURES } from "@/config/features";
import ChapterNav from "@/components/home/ChapterNav";
import { demoVideo, type VideoConfig } from "@/config/media";
import type { Locale } from "@/i18n";
import { seoMetadata } from "@/lib/seo";

// Below-fold components, code-split into separate JS chunks so the
// initial bundle only contains what's visible above the fold.
const WelcomeFilm = dynamic(() => import("@/components/home/WelcomeFilm"));
const OneOrder = dynamic(() => import("@/components/home/OneOrder"));
const TechStrip = dynamic(() => import("@/components/home/TechStrip"));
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
  // The page reads as one story (see ChapterNav for its chapters), one idea
  // per section: what we do, one order followed from start to finish, who it
  // fits, what it costs today, proof, people, questions, booking.
  return (
    <>
      <ChapterNav locale={locale} />

      {/* Nav and footer live in the layouts. The hero is one sentence, one
          button and one moving picture of the work, then the client names. */}
      <Hero locale={locale} />

      {/* Welcome video, right after the hero. */}
      {FEATURES.welcomeFilm && <WelcomeFilm locale={locale} />}

      {/* What we do, shown on one order: the film "One order" as a scroll
          story, from the customer's email to the approved order in the ERP. */}
      <OneOrder locale={locale} />

      {/* Partners and platforms we work with: moving logo strip. (A separate "Official
          partners" strip, components/home/OfficialPartners, can be added here
          once a written partnership exists.) */}
      <TechStrip locale={locale} />

      {/* Who we help: the three industries. (The service list lives on
          /services: everything is custom, so the homepage shows the change
          and the fit instead.) */}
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
      <Team locale={locale} plain />

      {/* Questions: four short video answers from the pre-call set with
          Matteo, then the written FAQ. */}
      <QuickAnswers locale={locale} />
      <Faq locale={locale} plain />

      {/* Start: what happens after you book (the five process steps) and
          the booking button (#book). */}
      <ClosingCta locale={locale} />
    </>
  );
}
