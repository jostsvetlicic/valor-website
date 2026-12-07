import type { CSSProperties } from "react";
import type { Dict, Locale } from "@/i18n";

/**
 * One small picture per industry for the overview cards: what arrives on
 * paper and what VALOR makes of it. Each uses the same example data as that
 * industry's story (the order with 14 lines, shipment 7781, call-off 4471-A),
 * so the card and the page behind it show one and the same case. Example
 * data, labelled as such on the page. Styles: "Industry pictures" in
 * globals.css.
 */

type Copy = {
  order: { doc: string; by: string; lines: string; win: string; read: string; match: string; differ: string; ready: string };
  ship: { inv: string; pl: string; gross: string; invKg: string; plKg: string; ready: string; differ: string };
  plan: { win: string; inPlan: string; newCall: string; changed: string };
};

const copy: Dict<Copy> = {
  en: {
    order: {
      doc: "Purchase order",
      by: "PDF by email",
      lines: "14 lines",
      win: "ERP · Sales order",
      read: "14 lines read",
      match: "13 match your price list",
      differ: "Line 7: price differs",
      ready: "Draft ready for review",
    },
    ship: {
      inv: "Commercial invoice",
      pl: "Packing list",
      gross: "Gross weight",
      invKg: "8,420 kg",
      plKg: "8,240 kg",
      ready: "6 of 7 fields ready",
      differ: "Gross weight differs",
    },
    plan: { win: "ERP · Delivery plan · 4471-A", inPlan: "In your plan", newCall: "New call-off", changed: "3 weeks changed" },
  },
  sl: {
    order: {
      doc: "Naročilnica",
      by: "PDF po e-pošti",
      lines: "14 postavk",
      win: "ERP · Prodajno naročilo",
      read: "14 postavk prebranih",
      match: "13 se ujema z vašim cenikom",
      differ: "Postavka 7: cena odstopa",
      ready: "Osnutek pripravljen za pregled",
    },
    ship: {
      inv: "Trgovski račun",
      pl: "Pakirni list",
      gross: "Bruto teža",
      invKg: "8.420 kg",
      plKg: "8.240 kg",
      ready: "6 od 7 polj pripravljenih",
      differ: "Bruto teža se razlikuje",
    },
    plan: { win: "ERP · Plan dobav · 4471-A", inPlan: "V vašem planu", newCall: "Novi odpoklic", changed: "3 tedni spremenjeni" },
  },
};

/** The call-off of the schedule story: [week, planned quantity, new quantity]. */
const WEEKS: [number, number, number][] = [
  [42, 1200, 1200],
  [43, 1200, 1440],
  [44, 1000, 1000],
  [45, 1000, 0],
  [46, 0, 1000],
];
const PEAK = Math.max(...WEEKS.flatMap(([, plan, next]) => [plan, next]));

const at = (seconds: number) => ({ "--d": seconds }) as CSSProperties;

function Tick() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

/** Grey bars standing in for the lines of a document; `flag` marks one of them. */
function Lines({ count, flag }: { count: number; flag?: number }) {
  return (
    <ul className="ip-lines" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <li key={i} className={i === flag ? "is-flag" : undefined}>
          <i />
          <i />
          <i />
        </li>
      ))}
    </ul>
  );
}

function Bar({ title }: { title: string }) {
  return (
    <div className="sy-bar">
      <span className="sy-dots" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <b>{title}</b>
    </div>
  );
}

function Order({ t }: { t: Copy["order"] }) {
  return (
    <div className="ip-box ip-order">
      <div className="sy-paper ip-paper sy-a" style={at(0.1)}>
        <p className="ip-k">{t.doc}</p>
        <p className="ip-s">{t.by}</p>
        <Lines count={6} flag={4} />
        <p className="ip-f">{t.lines}</p>
      </div>
      <div className="sy-win ip-win sy-a" style={at(0.55)}>
        <Bar title={t.win} />
        <div className="sy-body">
          <p className="ip-row sy-a" style={at(0.95)}>
            <Tick />
            {t.read}
          </p>
          <p className="ip-row sy-a" style={at(1.25)}>
            <Tick />
            {t.match}
          </p>
          <p className="ip-row is-amber sy-a" style={at(1.55)}>
            {t.differ}
          </p>
          <span className="sy-chip sy-gold sy-a" style={at(1.95)}>
            {t.ready}
          </span>
        </div>
      </div>
    </div>
  );
}

function Shipment({ t }: { t: Copy["ship"] }) {
  return (
    <div className="ip-box ip-ship">
      <div className="sy-paper ip-paper sy-a" style={at(0.1)}>
        <p className="ip-k">{t.inv}</p>
        <Lines count={3} />
        <p className="ip-kv">
          {t.gross}
          <b>{t.invKg}</b>
        </p>
      </div>
      <div className="sy-paper ip-paper sy-a" style={at(0.45)}>
        <p className="ip-k">{t.pl}</p>
        <Lines count={3} />
        <p className="ip-kv">
          {t.gross}
          <b>{t.plKg}</b>
        </p>
      </div>
      <span className="ip-neq sy-a sy-pop" style={at(1.1)} aria-hidden="true">
        ≠
      </span>
      <div className="ip-foot">
        <span className="sy-chip sy-green sy-a" style={at(1.5)}>
          <Tick />
          {t.ready}
        </span>
        <span className="sy-chip sy-amber sy-a" style={at(1.8)}>
          {t.differ}
        </span>
      </div>
    </div>
  );
}

function Plan({ t }: { t: Copy["plan"] }) {
  return (
    <div className="ip-box ip-plan">
      <div className="sy-win ip-win sy-a" style={at(0.1)}>
        <Bar title={t.win} />
        <div className="sy-body">
          <div className="ip-bars">
            {WEEKS.map(([week, plan, next], i) => (
              <div key={week} className={plan === next ? undefined : "is-changed"}>
                <span className="ip-pair" aria-hidden="true">
                  <i style={{ "--h": plan / PEAK, "--d": 0.5 + i * 0.08 } as CSSProperties} />
                  <i style={{ "--h": next / PEAK, "--d": 0.95 + i * 0.1 } as CSSProperties} />
                </span>
                <b>{week}</b>
              </div>
            ))}
          </div>
          <p className="ip-legend">
            <span>
              <i aria-hidden="true" />
              {t.inPlan}
            </span>
            <span>
              <i aria-hidden="true" />
              {t.newCall}
            </span>
            <em className="sy-chip sy-gold sy-a" style={at(1.7)}>
              {t.changed}
            </em>
          </p>
        </div>
      </div>
    </div>
  );
}

const PICTURES: Record<string, (t: Copy) => React.ReactNode> = {
  "wholesale-distribution": (t) => <Order t={t.order} />,
  "freight-forwarding-customs": (t) => <Shipment t={t.ship} />,
  "manufacturing-suppliers": (t) => <Plan t={t.plan} />,
};

export function hasIndustryPicture(slug: string) {
  return slug in PICTURES;
}

export default function IndustryPicture({ slug, locale = "en" }: { slug: string; locale?: Locale }) {
  const draw = PICTURES[slug];
  if (!draw) return null;
  return <div className="ip-view">{draw(copy[locale])}</div>;
}
