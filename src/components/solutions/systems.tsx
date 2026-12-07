import type { CSSProperties, ReactNode } from "react";
import Sparkle from "@/components/Sparkle";
import { clsx } from "@/lib/clsx";
import { sampleLeadByLocale } from "@/content/solutions";
import { systemCopy } from "@/content/solutionSystems";
import type { Locale } from "@/i18n";

/**
 * The six system pictures on /solutions: what each system puts on a
 * person's screen. Plain markup; the look and the motion live in the
 * "system pictures" block of globals.css. Every picture has two panes
 * (what comes in, what the person gets) joined by a gold arrow, and
 * builds up in the order of that solution's four steps.
 */

/** When each of the four steps starts, in seconds after the picture comes into view. */
export const STEP_AT = [0.15, 0.95, 1.75, 2.55] as const;
const [T1, T2, T3, T4] = STEP_AT;

/** A part's place in the build-up, read by the CSS as var(--d). */
const at = (seconds: number) => ({ "--d": Number(seconds.toFixed(2)) }) as CSSProperties;
const vars = (v: Record<string, string | number>) => v as CSSProperties;

function Tick() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

/** A window of the client's own tool, with its title bar. */
function Win({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="sy-win">
      <div className="sy-bar">
        <span className="sy-dots">
          <i />
          <i />
          <i />
        </span>
        <b>{title}</b>
      </div>
      <div className="sy-body">{children}</div>
    </div>
  );
}

/** The gold arrow from what comes in to what the person gets. */
function Flow() {
  return <span aria-hidden="true" className="sy-link" />;
}

/* 01. Sales Engine: companies scored against the criteria, one lead handed over. */
function SalesSystem({ locale }: { locale: Locale }) {
  const t = systemCopy[locale].sales;
  const lead = sampleLeadByLocale[locale];
  const [company, industry, ...facts] = lead.fields;
  return (
    <>
      <div className="sy-pane">
        <Win title={t.listTitle}>
          <p className="sy-chips sy-a" style={at(T1)}>
            {t.criteria.map((c) => (
              <em key={c} className="sy-chip sy-mute">
                {c}
              </em>
            ))}
          </p>
          <ul className="sy-cos">
            {t.rows.map((r, i) => (
              <li key={r.name} className={clsx("sy-co sy-a", r.pick && "is-pick", r.out && "is-out")} style={at(T1 + 0.1 + i * 0.09)}>
                <span className="sy-co-n">
                  <b>{r.name}</b>
                  <small>{r.meta}</small>
                </span>
                <span className="sy-meter">
                  <i style={vars({ "--v": r.score / 100, "--d": Number((T1 + 0.4 + i * 0.09).toFixed(2)) })} />
                </span>
                <em>{r.score}</em>
              </li>
            ))}
          </ul>
          <p className="sy-s sy-note">{t.below}</p>
        </Win>
      </div>
      <Flow />
      <div className="sy-pane">
        <Win title={t.leadTitle}>
          <div className="sy-top sy-a" style={at(T1 + 0.6)}>
            <span>
              <b className="sy-h">{company.value}</b>
              <small className="sy-s">{industry.value}</small>
            </span>
            <span className="sy-score">
              <span className="sy-ring" style={vars({ "--v": lead.score })}>
                <b>{lead.score}</b>
              </span>
              <small>{t.fit}</small>
            </span>
          </div>
          <dl className="sy-facts">
            {facts.map((f, i) => (
              <div key={f.key} className="sy-a" style={at(T2 + i * 0.12)}>
                <dt className="sy-k">{f.key}</dt>
                <dd className={clsx("sy-t", f.ok && "sy-ok")}>{f.value}</dd>
              </div>
            ))}
          </dl>
          <div className="sy-signal sy-a" style={at(T2 + 0.5)}>
            <p className="sy-k">{lead.signalKey}</p>
            <p className="sy-t">{t.signal}</p>
          </div>
          <p className="sy-actions">
            <em className="sy-chip sy-gold sy-a" style={at(T3)}>
              {t.drafted}
            </em>
            <span className="sy-btn sy-btn-amber sy-a" style={at(T4)}>
              {t.approve}
            </span>
          </p>
        </Win>
      </div>
    </>
  );
}

/* 02. Market Intelligence: a radar over public sources, three targets with a dated reason. */
const QUIET_DOTS = [
  [46, 16],
  [83, 50],
  [38, 64],
  [53, 45],
  [19, 60],
  [73, 43],
  [33, 25],
  [55, 87],
  [14, 42],
];
const LIVE_DOTS = [
  [66, 24],
  [26, 41],
  [61, 71],
];

function MarketSystem({ locale }: { locale: Locale }) {
  const t = systemCopy[locale].market;
  return (
    <>
      <div className="sy-pane sy-open">
        <p className="sy-k sy-a" style={at(T1)}>
          {t.radarTitle}
        </p>
        <div className="sy-radar">
          <i className="sy-radar-ring sy-radar-r1" />
          <i className="sy-radar-ring sy-radar-r2" />
          <i className="sy-radar-x" />
          <i className="sy-radar-y" />
          <i className="sy-sweep" />
          {QUIET_DOTS.map(([x, y]) => (
            <i key={`${x}-${y}`} className="sy-dot" style={{ left: `${x}%`, top: `${y}%` }} />
          ))}
          {LIVE_DOTS.map(([x, y], i) => (
            <span key={t.blips[i]} className="sy-blip sy-a sy-pop" style={{ left: `${x}%`, top: `${y}%`, ...at(T2 + i * 0.2) }}>
              <i />
              <em className="sy-chip sy-gold">{t.blips[i]}</em>
            </span>
          ))}
        </div>
        <p className="sy-chips sy-chips-c sy-a" style={at(T1 + 0.15)}>
          {t.sources.map((s) => (
            <em key={s} className="sy-chip sy-mute">
              {s}
            </em>
          ))}
        </p>
      </div>
      <Flow />
      <div className="sy-pane">
        <Win title={t.briefTitle}>
          <ul className="sy-targets">
            {t.targets.map((g, i) => (
              <li key={g.signal} className="sy-target sy-a" style={at(T3 + i * 0.16)}>
                <p className="sy-target-top">
                  <b className="sy-t">{g.signal}</b>
                  <span className="sy-when">{g.when}</span>
                </p>
                <p className="sy-s">{g.who}</p>
                <p className="sy-chips">
                  <em className="sy-chip sy-green">
                    <Tick />
                    {g.chips[0]}
                  </em>
                  <em className="sy-chip sy-mute">{g.chips[1]}</em>
                </p>
              </li>
            ))}
          </ul>
          <p className="sy-actions sy-a" style={at(T4)}>
            <em className="sy-chip sy-gold">{t.evidence}</em>
          </p>
        </Win>
      </div>
    </>
  );
}

/* 03. Company Brain: approved documents on one side, a question answered with its source on the other. */
function BrainSystem({ locale }: { locale: Locale }) {
  const t = systemCopy[locale].brain;
  return (
    <>
      <div className="sy-pane">
        <Win title={t.libTitle}>
          <ul className="sy-docs">
            {t.docs.map((doc, i) => (
              <li key={doc.name + doc.ver} className={clsx("sy-doc sy-a", doc.pick && "is-pick", doc.old && "is-old")} style={at(T1 + i * 0.1)}>
                <i className="sy-sheet" />
                <span className="sy-doc-n">
                  <b>{doc.name}</b>
                  <small>{doc.ver}</small>
                </span>
                <em className={clsx("sy-chip sy-a", doc.old ? "sy-mute" : "sy-green")} style={at(T2 + i * 0.1)}>
                  {!doc.old && <Tick />}
                  {doc.state}
                </em>
              </li>
            ))}
          </ul>
        </Win>
      </div>
      <Flow />
      <div className="sy-pane">
        <Win title={t.chatTitle}>
          <p className="sy-q sy-a" style={at(T3)}>
            {t.question}
          </p>
          <div className="sy-ans sy-a" style={at(T3 + 0.45)}>
            <i className="sy-mark">
              <Sparkle solid className="h-[0.9em] w-[0.75em]" />
            </i>
            <p className="sy-t">{t.answer}</p>
          </div>
          <div className="sy-paper sy-source sy-a" style={at(T3 + 0.9)}>
            <p className="sy-source-k">
              <b>{t.sourceLabel}</b>
              {t.sourceName}
            </p>
            <p className="sy-source-q">
              <mark>{t.sourceQuote}</mark>
            </p>
          </div>
          <p className="sy-actions sy-a" style={at(T4 + 0.3)}>
            <em className="sy-chip sy-green">
              <Tick />
              {t.verified}
            </em>
          </p>
        </Win>
      </div>
    </>
  );
}

/* 04. Business Analytics: three connected sources, one question, a chart for an answer. */
function AnalyticsSystem({ locale }: { locale: Locale }) {
  const t = systemCopy[locale].analytics;
  const below = Math.max(0, ...t.bars.map((b) => -b.value));
  const above = Math.max(0, ...t.bars.map((b) => b.value));
  const zero = (below / (below + above)) * 100;
  const perPoint = 100 / (below + above);
  const pct = (n: number) => (locale === "sl" ? `${n} %` : `${n}%`);
  return (
    <>
      <div className="sy-pane sy-open sy-pane-narrow">
        <p className="sy-k sy-a" style={at(T1)}>
          {t.sourcesTitle}
        </p>
        <ul className="sy-sources">
          {t.sources.map((s, i) => (
            <li key={s.name} className="sy-win sy-source sy-a" style={at(T1 + 0.1 + i * 0.12)}>
              <span>
                <b className="sy-t">{s.name}</b>
                <small className="sy-s">{s.sub}</small>
              </span>
              <em className="sy-live sy-a" style={at(T2 + i * 0.12)}>
                <i />
                {t.live}
              </em>
            </li>
          ))}
        </ul>
      </div>
      <Flow />
      <div className="sy-pane sy-pane-wide">
        <Win title={t.askTitle}>
          <p className="sy-ask sy-a" style={at(T3)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="6.5" />
              <path d="m20 20-4.2-4.2" />
            </svg>
            {t.question}
          </p>
          <p className="sy-h sy-answer sy-a" style={at(T3 + 0.4)}>
            {t.answer}
          </p>
          <p className="sy-k sy-unit sy-a" style={at(T3 + 0.5)}>
            {t.unit}
          </p>
          <ul className="sy-chart">
            {t.bars.map((b, i) => {
              const width = Math.abs(b.value) * perPoint;
              const neg = b.value < 0;
              return (
                <li key={b.name} className="sy-a" style={at(T3 + 0.55 + i * 0.08)}>
                  <span className="sy-s">{b.name}</span>
                  <span className="sy-track" style={vars({ "--zero": `${zero}%` })}>
                    <i
                      className={neg ? "is-neg" : "is-pos"}
                      style={vars({ left: `${neg ? zero - width : zero}%`, width: `${width}%`, "--d": Number((T3 + 0.8 + i * 0.08).toFixed(2)) })}
                    />
                  </span>
                  <em className={neg ? "is-neg" : undefined}>
                    {neg ? "-" : "+"}
                    {pct(Math.abs(b.value))}
                  </em>
                </li>
              );
            })}
          </ul>
          <p className="sy-t sy-cause sy-a" style={at(T4)}>
            {t.cause}
          </p>
          <p className="sy-chips sy-a" style={at(T4 + 0.2)}>
            <em className="sy-chip sy-gold">{t.time}</em>
            <em className="sy-chip sy-mute">{t.from}</em>
          </p>
        </Win>
      </div>
    </>
  );
}

/* 05. Customer Service: a routine request answered in the chat, a complaint handed to a person. */
function ServiceSystem({ locale }: { locale: Locale }) {
  const t = systemCopy[locale].service;
  const when = [T1, T2, T3, T3 + 0.45];
  return (
    <>
      <div className="sy-pane">
        <div className="sy-win sy-phone">
          <div className="sy-phone-top sy-a" style={at(T1 - 0.1)}>
            <b className="sy-t">{t.chatTitle}</b>
            <span className="sy-chips">
              {t.channels.map((c) => (
                <em key={c} className="sy-chip sy-mute">
                  {c}
                </em>
              ))}
            </span>
          </div>
          <p className="sy-s sy-time">{t.time}</p>
          <ul className="sy-chat">
            {t.messages.map((m, i) => (
              <li key={m.text} className={clsx("sy-msg sy-a", m.who === "a" ? "is-a" : "is-c")} style={at(when[i] ?? T3)}>
                <span>{m.text}</span>
                {m.note && <small>{m.note}</small>}
                {i === t.messages.length - 1 && (
                  <em className="sy-chip sy-green">
                    <Tick />
                    {t.booked}
                  </em>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <Flow />
      <div className="sy-pane">
        <Win title={t.teamTitle}>
          <div className="sy-done sy-a" style={at(T3 + 0.75)}>
            <i className="sy-ic-ok">
              <Tick />
            </i>
            <span>
              <b className="sy-t">{t.done.title}</b>
              <small className="sy-s">{t.done.sub}</small>
            </span>
          </div>
          <div className="sy-esc sy-a" style={at(T4)}>
            <p className="sy-esc-tag">
              <i />
              {t.escalated.tag}
            </p>
            <p className="sy-h">{t.escalated.title}</p>
            <dl className="sy-rows">
              {t.escalated.rows.map(([k, v]) => (
                <div key={k}>
                  <dt className="sy-s">{k}</dt>
                  <dd className="sy-t">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="sy-actions">
              <em className="sy-chip sy-gold">{t.escalated.draft}</em>
              <span className="sy-btn">{t.escalated.take}</span>
            </p>
          </div>
        </Win>
      </div>
    </>
  );
}

/* 06. Car Dealer 360: the wheel of six department scores, one department opened. */
const SPOKES = [
  [0, -1],
  [0.866, -0.5],
  [0.866, 0.5],
  [0, 1],
  [-0.866, 0.5],
  [-0.866, -0.5],
];

function DealerSystem({ locale }: { locale: Locale }) {
  const t = systemCopy[locale].dealer;
  const picked = t.departments.find((d) => d.pick) ?? t.departments[0];
  return (
    <>
      <div className="sy-pane sy-open">
        <div className="sy-wheel">
          <i className="sy-orbit" />
          {SPOKES.map((_, i) => (
            <i key={i} className="sy-spoke" style={vars({ "--a": `${-90 + i * 60}deg` })} />
          ))}
          <span className="sy-hub sy-a sy-pop" style={at(T1)}>
            <b>360</b>
            <small>{t.hub}</small>
          </span>
          {t.departments.map((dep, i) => (
            <span
              key={dep.name}
              className={clsx("sy-node sy-a sy-pop", dep.pick && "is-pick", dep.score < 65 && "is-warn")}
              style={vars({ "--x": SPOKES[i][0], "--y": SPOKES[i][1], "--d": Number((T2 + i * 0.1).toFixed(2)) })}
            >
              <span className="sy-ring" style={vars({ "--v": dep.score })}>
                <b>{dep.score}</b>
              </span>
              <small>{dep.name}</small>
            </span>
          ))}
        </div>
      </div>
      <Flow />
      <div className="sy-pane">
        <Win title={`360 · ${t.detailTitle}`}>
          <div className="sy-top sy-a" style={at(T3)}>
            <span>
              <b className="sy-h">{t.detailTitle}</b>
              <small className="sy-s">
                {t.benchmark} {t.benchmarkScore}
              </small>
            </span>
            <b className="sy-big is-warn">{picked.score}</b>
          </div>
          <div className="sy-bench sy-a" style={at(T3 + 0.15)}>
            <i style={vars({ "--v": picked.score / 100, "--d": Number((T3 + 0.3).toFixed(2)) })} />
            <span style={{ left: `${t.benchmarkScore}%` }} />
          </div>
          <ul className="sy-obs">
            {t.observations.map((o, i) => (
              <li key={o.text} className="sy-a" style={at(T3 + 0.3 + i * 0.12)}>
                <span className="sy-t">{o.text}</span>
                <em className={clsx("sy-chip", o.warn ? "sy-amber" : "sy-green")}>{o.state}</em>
              </li>
            ))}
          </ul>
          <p className="sy-k sy-prio-k sy-a" style={at(T4)}>
            {t.prioritiesLabel}
          </p>
          <ol className="sy-prio">
            {t.priorities.map((p, i) => (
              <li key={p} className="sy-a" style={at(T4 + 0.1 + i * 0.1)}>
                <i>{i + 1}</i>
                <span className="sy-t">{p}</span>
              </li>
            ))}
          </ol>
          <p className="sy-actions sy-a" style={at(T4 + 0.5)}>
            <em className="sy-chip sy-gold">{t.ready}</em>
          </p>
        </Win>
      </div>
    </>
  );
}

const pictures: Record<string, (props: { locale: Locale }) => ReactNode> = {
  sales: SalesSystem,
  market: MarketSystem,
  brain: BrainSystem,
  analytics: AnalyticsSystem,
  service: ServiceSystem,
  dealer: DealerSystem,
};

/** The picture for one solution (by its id in content/solutions), or nothing. */
export function SystemPicture({ id, locale }: { id: string; locale: Locale }) {
  const Picture = pictures[id];
  return Picture ? <Picture locale={locale} /> : null;
}

/** Whether a solution has a picture. */
export const hasSystemPicture = (id: string) => id in pictures;
