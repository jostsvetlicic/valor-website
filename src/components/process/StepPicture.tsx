import type { CSSProperties } from "react";
import { IconDocument } from "@/components/Icons";
import Sparkle from "@/components/Sparkle";
import RulePicture from "@/components/system/RulePicture";
import type { Dict, Locale } from "@/i18n";

/**
 * One small picture per step of the process (content/process), in order:
 * the 20-minute call, the measured test, the pilot whose price counts
 * towards the project, the project that joins your documents to your ERP,
 * and support with the next process on the same base. They show the step,
 * not a result: no figures beyond the ones in the step itself. Styles:
 * "Process" in globals.css; wrap in InView for the build-up.
 */

const copy: Dict<{
  min: string;
  free: string;
  pilot: string;
  project: string;
  credited: string;
  docs: string;
  erp: string;
  first: string;
  next: string;
  base: string;
}> = {
  en: {
    min: "min",
    free: "Free",
    pilot: "Pilot",
    project: "Project",
    credited: "Pilot price credited",
    docs: "Your documents",
    erp: "Your ERP",
    first: "First process",
    next: "Next process",
    base: "Same base",
  },
  sl: {
    min: "min",
    free: "Brezplačno",
    pilot: "Pilot",
    project: "Projekt",
    credited: "Cena pilota se upošteva",
    docs: "Vaši dokumenti",
    erp: "Vaš ERP",
    first: "Prvi proces",
    next: "Naslednji proces",
    base: "Ista osnova",
  },
};

const at = (seconds: number) => ({ "--d": seconds }) as CSSProperties;

function Tick() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

export default function StepPicture({ index, locale = "en" }: { index: number; locale?: Locale }) {
  const t = copy[locale];
  // The test is the "measured" rule itself: the same task timed before and after.
  if (index === 1) return <RulePicture rule="measured" locale={locale} />;
  return (
    <div className="rp" aria-hidden="true">
      <div className="rp-in">
        {index === 0 && (
          <div className="ps-call">
            <span className="ps-ring sy-a sy-pop" style={at(0.15)}>
              <b>20</b>
              <small>{t.min}</small>
            </span>
            <p className="rp-done sy-a" style={at(0.7)}>
              <Tick />
              {t.free}
            </p>
          </div>
        )}
        {index === 2 && (
          <>
            <p className="ps-split sy-a" style={at(0.1)}>
              <b>{t.pilot}</b>
              <span>{t.project}</span>
            </p>
            <p className="rp-done sy-a" style={at(1)}>
              <Tick />
              {t.credited}
            </p>
          </>
        )}
        {index === 3 && (
          <div className="ps-flow">
            <p className="ps-node sy-a" style={at(0.1)}>
              <span>
                <IconDocument />
              </span>
              {t.docs}
            </p>
            <i className="ps-wire" style={at(0.45)} />
            <p className="ps-node is-valor sy-a sy-pop" style={at(0.8)}>
              <span>
                <Sparkle className="h-6 w-5" />
              </span>
              VALOR
            </p>
            <i className="ps-wire" style={at(1.15)} />
            <p className="ps-node sy-a" style={at(1.5)}>
              <span>ERP</span>
              {t.erp}
            </p>
          </div>
        )}
        {index === 4 && (
          <div className="ps-stack">
            <p className="ps-blocks">
              <span className="sy-a" style={at(0.5)}>
                {t.first}
              </span>
              <span className="sy-a" style={at(1)}>
                {t.next}
              </span>
            </p>
            <p className="ps-base sy-a" style={at(0.1)}>
              {t.base}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
