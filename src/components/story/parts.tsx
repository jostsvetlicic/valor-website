import type { CSSProperties, ReactNode } from "react";

/**
 * Small pieces shared by the scroll stories (the order on the homepage, the
 * shipment and the schedule change on the industry pages). Their look and
 * their motion live in the "one order" block of globals.css.
 */

/** Position in a staggered sequence, read by the CSS as var(--r). */
export const at = (r: number) => ({ "--r": r }) as CSSProperties;

export function Tick() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

/** A value that changes once the person approves: the old one fades out, the new one in. */
export function Swap({ before, after }: { before: ReactNode; after: ReactNode }) {
  return (
    <span className="oo-swap">
      <span className="oo-old">{before}</span>
      <span className="oo-new">{after}</span>
    </span>
  );
}

/** The title bar of a window on the board. */
export function Bar({ title, sub, children }: { title: string; sub?: string; children?: ReactNode }) {
  return (
    <div className="oo-bar">
      <span className="oo-dots">
        <i />
        <i />
        <i />
      </span>
      <b>
        {title}
        {sub && <span> · {sub}</span>}
      </b>
      {children}
    </div>
  );
}

/** The window's status in its title bar: a draft by VALOR, then approved by a person. */
export function Status({ draft, approved }: { draft: string; approved: string }) {
  return (
    <span className="oo-status">
      <em className="oo-chip oo-chip-gold oo-st-draft">{draft}</em>
      <em className="oo-chip oo-chip-green oo-st-ok">
        <Tick />
        {approved}
      </em>
    </span>
  );
}

/** The email the document arrives in, with the rest of the morning's inbox under it. */
export function MailWindow({
  app,
  sender,
  time,
  subject,
  from,
  text,
  files,
  inbox,
}: {
  app: string;
  sender: string;
  time: string;
  subject: string;
  from: string;
  text: string;
  /** Attachments: file name and size. */
  files: [string, string][];
  /** Older messages below: sender, subject, when. */
  inbox: [string, string, string][];
}) {
  return (
    <div className="oo-win oo-mail">
      <Bar title={app} />
      <div className="oo-mail-body">
        <p className="oo-mail-top">
          <i className="oo-unread" />
          <span>{sender}</span>
          <em>{time}</em>
        </p>
        <p className="oo-mail-subj">{subject}</p>
        <p className="oo-mail-from">{from}</p>
        <p className="oo-mail-text">{text}</p>
        {files.length === 1 ? (
          <p className="oo-file">
            <i>PDF</i>
            <span>{files[0][0]}</span>
            <em>{files[0][1]}</em>
          </p>
        ) : (
          <p className="oo-files">
            {files.map(([name, size]) => (
              <span key={name} className="oo-file">
                <i>PDF</i>
                <span>{name}</span>
                <em>{size}</em>
              </span>
            ))}
          </p>
        )}
        <ul className="oo-inbox">
          {inbox.map(([who, what, when]) => (
            <li key={who}>
              <b>{who}</b>
              <em>{when}</em>
              <span>{what}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/**
 * The one thing that needs a person. Amber until they decide; a cursor picks
 * the second choice and approves, and the card turns green.
 */
export function DecisionCard({
  needs,
  approved,
  heading,
  ok,
  open,
  settled,
  keep,
  use,
  approve,
}: {
  needs: string;
  approved: string;
  heading: string;
  /** What already matches, in one line. */
  ok: string;
  /** The open point: what it is, and the two values that disagree. */
  open: [string, string];
  /** The same point once decided. */
  settled: [string, string];
  keep: string;
  use: string;
  approve: string;
}) {
  return (
    <div className="oo-win oo-card">
      <p className="oo-card-top">
        <span className="oo-old">
          <i className="oo-dot" />
          {needs}
        </span>
        <span className="oo-new">
          <i className="oo-dot" />
          {approved}
        </span>
      </p>
      <p className="oo-card-h">{heading}</p>
      <p className="oo-card-li">
        <i className="oo-ic oo-ic-ok">
          <Tick />
        </i>
        <span>{ok}</span>
      </p>
      <div className="oo-card-li oo-card-l7">
        <p className="oo-old">
          <i className="oo-ic oo-ic-warn">!</i>
          <span>
            <b>{open[0]}</b>
            <small>{open[1]}</small>
          </span>
        </p>
        <p className="oo-new">
          <i className="oo-ic oo-ic-ok">
            <Tick />
          </i>
          <span>
            <b>{settled[0]}</b>
            <small>{settled[1]}</small>
          </span>
        </p>
      </div>
      <p className="oo-choice">
        <span className="oo-btn">{keep}</span>
        <span className="oo-btn oo-btn-use">{use}</span>
      </p>
      <p className="oo-approve">
        <span className="oo-old">{approve}</span>
        <span className="oo-new">
          <Tick />
          {approved}
        </span>
      </p>
      <svg className="oo-cursor" viewBox="0 0 24 24">
        <path d="M5 3.2v16.4l4.4-4 2.8 6.2 2.9-1.3-2.8-6.1h6.1z" fill="#f5f0e8" stroke="#0a0a0a" strokeWidth={1.5} strokeLinejoin="round" />
      </svg>
    </div>
  );
}

/** Something prepared once the person has approved: where it goes, what it is, its state. */
export function OutCard({
  order,
  kicker,
  heading,
  sub,
  chip,
  tone,
}: {
  order: number;
  kicker: string;
  heading: string;
  sub: string;
  chip: string;
  /** green = done, amber = waits for a person, gold = by VALOR. */
  tone: "green" | "amber" | "gold";
}) {
  return (
    <div className="oo-win oo-out" style={at(order)}>
      <p className="oo-out-k">{kicker}</p>
      <p className="oo-out-h">{heading}</p>
      <p className="oo-out-s">{sub}</p>
      <em className={`oo-chip oo-chip-${tone}`}>
        {tone === "green" && <Tick />}
        {chip}
      </em>
    </div>
  );
}

/** The drafted reply, waiting for a person to send it. */
export function ReplyCard({ order, to, drafted, body, send }: { order: number; to: string; drafted: string; body: string; send: string }) {
  return (
    <div className="oo-win oo-out oo-reply" style={at(order)}>
      <p className="oo-out-k">{to}</p>
      <em className="oo-chip oo-chip-gold">{drafted}</em>
      <p className="oo-reply-text">{body}</p>
      <p className="oo-send">
        <span className="oo-btn">{send}</span>
      </p>
    </div>
  );
}
