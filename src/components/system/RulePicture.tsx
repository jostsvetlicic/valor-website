import type { CSSProperties } from "react";
import type { Dict, Locale } from "@/i18n";

/**
 * The three rules of every project as small pictures: the work is measured
 * before and after, a person approves, and every step is logged. No figures:
 * the pictures show the rule, the numbers come from the client's own test.
 * Styles: "Rule pictures" in globals.css; wrap in InView for the build-up.
 */

export type Rule = "measured" | "approved" | "logged";
export const RULES: Rule[] = ["measured", "approved", "logged"];

const copy: Dict<{
  before: string;
  after: string;
  unit: string;
  draft: string;
  approve: string;
  approved: string;
  log: [string, string, string];
}> = {
  en: {
    before: "Before",
    after: "After",
    unit: "Minutes per document",
    draft: "Draft",
    approve: "Approve",
    approved: "Approved by a person",
    log: ["Read", "Drafted", "Approved"],
  },
  sl: {
    before: "Prej",
    after: "Potem",
    unit: "Minute na dokument",
    draft: "Osnutek",
    approve: "Odobri",
    approved: "Odobrila oseba",
    log: ["Prebrano", "Pripravljeno", "Odobreno"],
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

export default function RulePicture({ rule, locale = "en" }: { rule: Rule; locale?: Locale }) {
  const t = copy[locale];
  return (
    <div className="rp" aria-hidden="true">
      <div className="rp-in">
        {rule === "measured" && (
          <>
            <div className="rp-bars">
              <p>
                {t.before}
                <i style={at(0.15)} />
              </p>
              <p>
                {t.after}
                <i style={at(0.55)} />
              </p>
            </div>
            <p className="rp-cap sy-a" style={at(0.9)}>
              {t.unit}
            </p>
          </>
        )}
        {rule === "approved" && (
          <>
            <div className="rp-card sy-a" style={at(0.15)}>
              <p>
                <span className="sy-k">{t.draft}</span>
                <span className="rp-ok sy-a sy-pop" style={at(0.7)}>
                  <Tick />
                  {t.approve}
                </span>
              </p>
              <ul>
                <li />
                <li />
              </ul>
            </div>
            <p className="rp-done sy-a" style={at(1.2)}>
              <Tick />
              {t.approved}
            </p>
          </>
        )}
        {rule === "logged" && (
          <ul className="rp-log">
            {t.log.map((line, i) => (
              <li key={line} className="sy-a" style={at(0.15 + i * 0.35)}>
                <Tick />
                {line}
                <i />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
