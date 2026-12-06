import { IconChat, IconDocument, IconMail } from "@/components/Icons";
import Sparkle from "@/components/Sparkle";
import type { Dict, Locale } from "@/i18n";
import { clsx } from "@/lib/clsx";

type Kind = "mail" | "doc" | "chat";
/** One piece of work: what it is, how it arrives, and where it ends up. */
type Item = { kind: Kind; title: string; from: string; done: string };

// The kinds of work named on the industry pages. No senders, numbers or
// results: these are types of document, not claims about a client.
const copy: Dict<{ aria: string; items: Item[] }> = {
  en: {
    aria: "Orders, invoices and questions arrive by email, PDF and WhatsApp. VALOR reads each one, and it lands in your systems, ready for a person on your team to approve.",
    items: [
      { kind: "mail", title: "Customer order", from: "Email with a PDF", done: "Draft order in your ERP" },
      { kind: "doc", title: "Supplier invoice", from: "PDF attachment", done: "Checked, ready to book" },
      { kind: "chat", title: "Delivery question", from: "WhatsApp", done: "Reply drafted" },
      { kind: "doc", title: "Delivery note", from: "Scanned PDF", done: "Matched to the order" },
      { kind: "mail", title: "Order confirmation", from: "Email with a PDF", done: "Checked against the order" },
      { kind: "doc", title: "Shipment documents", from: "Email with PDFs", done: "Customs data prepared" },
    ],
  },
  sl: {
    aria: "Naročila, računi in vprašanja prihajajo po e-pošti, v PDF in po WhatsAppu. VALOR vsakega prebere, nato pristane v vaših sistemih, pripravljen, da ga potrdi oseba iz vaše ekipe.",
    items: [
      { kind: "mail", title: "Naročilo kupca", from: "E-pošta s PDF", done: "Osnutek naročila v ERP" },
      { kind: "doc", title: "Račun dobavitelja", from: "PDF v prilogi", done: "Preverjeno za knjiženje" },
      { kind: "chat", title: "Vprašanje o dostavi", from: "WhatsApp", done: "Odgovor pripravljen" },
      { kind: "doc", title: "Dobavnica", from: "Skeniran PDF", done: "Usklajena z naročilom" },
      { kind: "mail", title: "Potrditev naročila", from: "E-pošta s PDF", done: "Preverjena z naročilom" },
      { kind: "doc", title: "Dokumenti pošiljke", from: "E-pošta s PDF", done: "Pripravljeno za carino" },
    ],
  },
};

const icons = { mail: IconMail, doc: IconDocument, chat: IconChat };

/** How each paper lies before it is read: a small tilt and a nudge up or down. */
const LIE = [
  { r: -3.2, y: 6 },
  { r: 2.4, y: -7 },
  { r: -1.5, y: 9 },
  { r: 3.4, y: -4 },
  { r: -2.6, y: -9 },
  { r: 1.8, y: 5 },
];

/** The list is repeated so the strip always covers both sides of the line. */
const SETS = 3;

function Strip({ items, done }: { items: Item[]; done: boolean }) {
  return (
    <ul className="pass-strip">
      {Array.from({ length: SETS }, (_, set) =>
        items.map((it, i) => {
          const Icon = icons[it.kind];
          const lie = LIE[i % LIE.length];
          return (
            <li
              key={`${set}-${it.title}`}
              className={clsx("pass-card", done ? "pass-card-done" : "pass-card-raw")}
              style={done ? undefined : ({ "--r": `${lie.r}deg`, "--y": `${lie.y}px` } as React.CSSProperties)}
            >
              <span
                className={clsx(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-[0.7rem] md:h-10 md:w-10",
                  done ? "bg-emerald-400/[0.14] text-emerald-400" : "bg-obsidian/[0.08] text-obsidian",
                )}
              >
                {done ? (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" className="h-[1.125rem] w-[1.125rem]">
                    <path d="m5 12.5 4.5 4.5L19 7.5" />
                  </svg>
                ) : (
                  <Icon className="h-5 w-5" />
                )}
              </span>
              <span className="min-w-0 flex-1 text-left">
                <span className="block truncate text-[0.9375rem] font-semibold leading-tight md:text-[0.96875rem]">{it.title}</span>
                <span
                  className={clsx(
                    "mt-1 block truncate text-[0.8125rem] leading-tight",
                    done ? "text-emerald-400" : "text-obsidian/65",
                  )}
                >
                  {done ? it.done : it.from}
                </span>
              </span>
            </li>
          );
        }),
      )}
    </ul>
  );
}

/**
 * The hero's one picture: the day's paperwork drifts in from the left as
 * loose papers, passes VALOR (the gold line) and comes out on the right as
 * tidy entries in the client's systems. Two copies of the same strip move
 * together, one drawn as papers and shown left of the line, one drawn as
 * finished entries and shown right of it, so each card changes exactly as it
 * crosses. CSS only, transform only; nothing here needs JavaScript.
 */
export default function HeroPass({ locale = "en" }: { locale?: Locale }) {
  const t = copy[locale];
  return (
    <div className="pass" role="img" aria-label={t.aria}>
      <div className="pass-track" aria-hidden="true">
        <div className="pass-layer pass-layer-raw">
          <Strip items={t.items} done={false} />
        </div>
        <div className="pass-layer pass-layer-done">
          <Strip items={t.items} done />
        </div>
      </div>
      {/* VALOR: the line the work passes through. */}
      <div className="pass-beam" aria-hidden="true">
        <span className="pass-mark">
          <Sparkle className="h-[1.125rem] w-[1.125rem]" />
        </span>
      </div>
    </div>
  );
}
