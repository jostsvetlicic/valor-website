import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { IconShield } from "@/components/Icons";
import Sparkle from "@/components/Sparkle";
import OneOrderScroll from "@/components/home/OneOrderScroll";
import { href, type Dict, type Locale } from "@/i18n";
import { clsx } from "@/lib/clsx";

/**
 * The example order, the same one as in the film "One order": 14 lines, and
 * line 7 is priced 0.50 under the price list. [item code, quantity, price in
 * cents]. Example data, shown as such on the page.
 */
const LINES: [string, number, number][] = [
  ["20114", 240, 385],
  ["20231", 120, 640],
  ["20377", 500, 42],
  ["20412", 500, 11],
  ["20455", 200, 125],
  ["20510", 60, 1890],
  ["20587", 120, 2140],
  ["20641", 300, 68],
  ["20702", 150, 235],
  ["20759", 400, 54],
  ["20816", 250, 92],
  ["20874", 600, 31],
  ["20933", 60, 710],
  ["20991", 180, 148],
];
/** Index of the line whose price differs, and the price the list has for it. */
const FLAG = 6;
const LIST_PRICE = 2190;
const NET_ORDER = LINES.reduce((sum, [, qty, price]) => sum + qty * price, 0);
const NET_LIST = NET_ORDER + LINES[FLAG][1] * (LIST_PRICE - LINES[FLAG][2]);
/** Phones show the first lines and say how many more there are. */
const PHONE_LINES = 8;

type Copy = {
  title: string;
  intro: string;
  /** One caption per step, in order. */
  steps: [string, string, string, string, string, string];
  approveLine: string;
  how: string;
  example: string;
  // The windows on the board.
  mail: string;
  customer: string;
  order: string;
  from: string;
  mailText: string;
  file: string;
  /** Older messages below the order: sender, subject, when. */
  inbox: [string, string, string][];
  po: string;
  no: string;
  custK: string;
  deliverBy: string;
  day: string;
  item: string;
  desc: string;
  qty: string;
  price: string;
  total: string;
  net: string;
  more: string;
  items: string[];
  erp: string;
  erpDoc: string;
  custNo: string;
  ref: string;
  deliv: string;
  lines: string;
  draft: string;
  approved: string;
  list: string;
  needs: string;
  cardOk: string;
  cardL7: string;
  cardL7b: string;
  cardL7ok: string;
  keep: string;
  use: string;
  approve: string;
  wh: string;
  whSub: string;
  ready: string;
  acc: string;
  invHead: string;
  invSub: string;
  draftNeeds: string;
  replyTo: string;
  drafted: string;
  replyBody: string;
  send: string;
};

const copy: Dict<Copy> = {
  en: {
    title: "Follow one order.",
    intro: "Today someone on your team types it into the ERP, line by line. This is the same order with VALOR.",
    steps: [
      "Monday, 08:02. An order arrives as a PDF.",
      "VALOR reads the email and the PDF.",
      "It writes the order into your ERP.",
      "It checks every price against your list. One is off.",
      "A person on your team decides and approves.",
      "The pick list, the invoice and the reply are prepared.",
    ],
    approveLine: "A person on your team approves everything. Nothing is sent without them.",
    how: "How it works, step by step",
    example: "Example data",
    mail: "Mail",
    customer: "Customer A",
    order: "Order 2026-1043",
    from: "Purchasing, Customer A",
    mailText: "Hello, please find our order attached: 14 lines, delivery by Thursday. Thank you.",
    file: "Order_2026-1043.pdf",
    inbox: [
      ["Forwarder D", "Customs documents for shipment 512", "07:41"],
      ["Customer C", "Did you receive our payment?", "Fri"],
      ["Supplier F", "Price list update for 2026", "Fri"],
    ],
    po: "PURCHASE ORDER",
    no: "No. 2026-1043",
    custK: "Customer",
    deliverBy: "Deliver by:",
    day: "Thursday",
    item: "Item",
    desc: "Description",
    qty: "Qty",
    price: "Price",
    total: "Total",
    net: "Net total",
    more: "+ 6 more lines",
    items: [
      "Steel bracket M8",
      "Anchor plate 80",
      "Hex bolt M10 × 60",
      "Hex nut M10",
      "Washer set A2",
      "Mounting rail 2 m",
      "Hinge 120 mm",
      "Spring clip 12",
      "Cable gland M20",
      "Gasket 40 mm",
      "End cap 30",
      "Spacer 12 mm",
      "Seal kit",
      "Hook bolt M8",
    ],
    erp: "ERP",
    erpDoc: "Sales order",
    custNo: "Customer no.",
    ref: "Order reference",
    deliv: "Delivery",
    lines: "14 lines",
    draft: "Draft · created by VALOR",
    approved: "Approved",
    list: "list",
    needs: "Needs a person",
    cardOk: "13 of 14 lines match your price list",
    cardL7: "Line 7 · Hinge 120 mm",
    cardL7b: "The order says 21.40. Your list says 21.90.",
    cardL7ok: "Line 7 now uses your list price",
    keep: "Keep 21.40",
    use: "Use 21.90",
    approve: "Approve order",
    wh: "Warehouse · Pick list",
    whSub: "14 lines · ship Thursday",
    ready: "Ready to pick",
    acc: "Accounting · Invoice",
    invHead: "Invoice 2026-0932",
    invSub: "Customer A · order 2026-1043",
    draftNeeds: "Draft · needs approval",
    replyTo: "Reply to Customer A",
    drafted: "Drafted by VALOR",
    replyBody:
      "Thank you for your order 2026-1043. All 14 lines are confirmed for Thursday. Line 7 is at our current list price, 21.90.",
    send: "Approve and send",
  },
  sl: {
    title: "Spremljajte eno naročilo.",
    intro: "Danes ga nekdo iz vaše ekipe pretipka v ERP, vrstico za vrstico. To je isto naročilo z VALOR.",
    steps: [
      "Ponedeljek, 08:02. Naročilo prispe kot PDF.",
      "VALOR prebere e-pošto in PDF.",
      "Naročilo vpiše v vaš ERP.",
      "Vsako ceno preveri z vašim cenikom. Ena odstopa.",
      "Odloči in potrdi oseba iz vaše ekipe.",
      "Odpremni nalog, račun in odgovor so pripravljeni.",
    ],
    approveLine: "Vse potrdi oseba iz vaše ekipe. Brez nje se nič ne pošlje.",
    how: "Kako deluje, korak za korakom",
    example: "Vzorčni podatki",
    mail: "Pošta",
    customer: "Kupec A",
    order: "Naročilo 2026-1043",
    from: "Nabava, Kupec A",
    mailText: "Pozdravljeni, v priponki pošiljamo naročilo: 14 postavk, dobava do četrtka. Hvala.",
    file: "Narocilo_2026-1043.pdf",
    inbox: [
      ["Špediter D", "Carinski dokumenti za pošiljko 512", "07:41"],
      ["Kupec C", "Ste prejeli naše plačilo?", "pet"],
      ["Dobavitelj F", "Posodobitev cenika za 2026", "pet"],
    ],
    po: "NAROČILNICA",
    no: "Št. 2026-1043",
    custK: "Kupec",
    deliverBy: "Rok dobave:",
    day: "četrtek",
    item: "Šifra",
    desc: "Opis",
    qty: "Kol.",
    price: "Cena",
    total: "Znesek",
    net: "Skupaj brez DDV",
    more: "+ še 6 postavk",
    items: [
      "Jekleni nosilec M8",
      "Sidrna plošča 80",
      "Vijak M10 × 60",
      "Matica M10",
      "Podložke A2",
      "Letev 2 m",
      "Tečaj 120 mm",
      "Sponka 12",
      "Uvodnica M20",
      "Tesnilo 40 mm",
      "Zaključni čep 30",
      "Distančnik 12 mm",
      "Komplet tesnil",
      "Vijak s kavljem M8",
    ],
    erp: "ERP",
    erpDoc: "Prodajno naročilo",
    custNo: "Št. kupca",
    ref: "Sklic naročila",
    deliv: "Dobava",
    lines: "14 postavk",
    draft: "Osnutek · pripravil VALOR",
    approved: "Potrjeno",
    list: "cenik",
    needs: "Potrebuje človeka",
    cardOk: "13 od 14 postavk se ujema z vašim cenikom",
    cardL7: "Postavka 7 · Tečaj 120 mm",
    cardL7b: "V naročilu je 21,40. V vašem ceniku je 21,90.",
    cardL7ok: "Postavka 7 zdaj uporablja ceno iz cenika",
    keep: "Obdrži 21,40",
    use: "Uporabi 21,90",
    approve: "Potrdi naročilo",
    wh: "Skladišče · Odpremni nalog",
    whSub: "14 postavk · odprema v četrtek",
    ready: "Pripravljeno",
    acc: "Računovodstvo · Račun",
    invHead: "Račun 2026-0932",
    invSub: "Kupec A · naročilo 2026-1043",
    draftNeeds: "Čaka na potrditev",
    replyTo: "Odgovor kupcu A",
    drafted: "Pripravil VALOR",
    replyBody:
      "Hvala za naročilo 2026-1043. Vseh 14 postavk je potrjenih za četrtek. Postavka 7 je po naši veljavni ceni iz cenika, 21,90.",
    send: "Potrdi in pošlji",
  },
};

/** 778990 -> "7,789.90" (en) or "7.789,90" (sl), without relying on the runtime's locale data. */
function money(cents: number, locale: Locale): string {
  const [whole, dec] = (cents / 100).toFixed(2).split(".");
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, locale === "sl" ? "." : ",");
  return `${grouped}${locale === "sl" ? "," : "."}${dec}`;
}

/** Position in a staggered sequence, read by the CSS as var(--r). */
const at = (r: number) => ({ "--r": r }) as CSSProperties;

function Tick() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

/** A value that changes once the person approves: the old one fades out, the new one in. */
function Swap({ before, after }: { before: ReactNode; after: ReactNode }) {
  return (
    <span className="oo-swap">
      <span className="oo-old">{before}</span>
      <span className="oo-new">{after}</span>
    </span>
  );
}

function Bar({ title, sub, children }: { title: string; sub?: string; children?: ReactNode }) {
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

/**
 * What VALOR does, shown on one order instead of described: the film "One
 * order" as a scroll story. The visitor scrolls and the order moves from the
 * customer's email into the ERP, through the price check and a person's
 * approval, to the prepared pick list, invoice and reply. The board is a
 * picture for sighted visitors (aria-hidden); the six captions are a real
 * ordered list, so the same story reads in order without it.
 */
export default function OneOrder({ locale = "en" }: { locale?: Locale }) {
  const t = copy[locale];
  const m = (cents: number) => money(cents, locale);

  return (
    <Section id="order" tone="void" className="pt-24 md:pt-32">
      <Container>
        <Reveal className="text-center">
          <h2 className="font-display t-statement text-cream">{t.title}</h2>
          <p className="mx-auto mt-5 max-w-[38rem] text-lg leading-relaxed text-cream/65 md:mt-6 md:text-xl md:leading-relaxed">{t.intro}</p>
        </Reveal>
      </Container>

      <OneOrderScroll>
        <div className="oo-stage">
          <div className="oo-view" aria-hidden="true">
            <div className="oo-board">
              {/* VALOR: the gold line the order travels on, and the mark at its head. */}
              <i className="oo-line" />
              <span className="oo-head">
                <Sparkle className="h-[0.95em] w-[0.95em]" />
              </span>

              {/* 1. The email. */}
              <div className="oo-obj" data-oo="mail">
                <div className="oo-win oo-mail">
                  <Bar title={t.mail} />
                  <div className="oo-mail-body">
                    <p className="oo-mail-top">
                      <i className="oo-unread" />
                      <span>{t.customer}</span>
                      <em>08:02</em>
                    </p>
                    <p className="oo-mail-subj">{t.order}</p>
                    <p className="oo-mail-from">{t.from}</p>
                    <p className="oo-mail-text">{t.mailText}</p>
                    <p className="oo-file">
                      <i>PDF</i>
                      <span>{t.file}</span>
                      <em>86 KB</em>
                    </p>
                    <ul className="oo-inbox">
                      {t.inbox.map(([who, what, when]) => (
                        <li key={who}>
                          <b>{who}</b>
                          <em>{when}</em>
                          <span>{what}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* 2. The attached order, as a sheet of paper. */}
              <div className="oo-obj" data-oo="paper">
                <div className="oo-paper">
                  <i className="oo-scan" />
                  <div className="oo-paper-top">
                    <i className="oo-logo" />
                    <p>
                      <b>{t.po}</b>
                      {t.no}
                    </p>
                  </div>
                  <p className="oo-lbl">{t.custK}</p>
                  <p className="oo-cust">
                    <span className="oo-hl" style={at(-2)}>
                      {t.customer}
                    </span>
                  </p>
                  <i className="oo-addr" />
                  <i className="oo-addr oo-addr-2" />
                  <p className="oo-deliver">
                    {t.deliverBy}{" "}
                    <b className="oo-hl" style={at(-1)}>
                      {t.day}
                    </b>
                  </p>
                  <div className="oo-prow oo-phead">
                    <span>{t.item}</span>
                    <span>{t.desc}</span>
                    <span>{t.qty}</span>
                    <span>{t.price}</span>
                  </div>
                  {LINES.map(([code, qty, price], i) => (
                    <div key={code} className={clsx("oo-prow", i >= PHONE_LINES && "oo-rest")} style={at(i)}>
                      <span>
                        <i className="oo-hl">{code}</i>
                      </span>
                      <span>{t.items[i]}</span>
                      <span>
                        <i className="oo-hl">{qty}</i>
                      </span>
                      <span>
                        <i className="oo-hl">{m(price)}</i>
                      </span>
                    </div>
                  ))}
                  <p className="oo-more">{t.more}</p>
                  <p className="oo-pnet">
                    <span>{t.net}</span>
                    <b>{m(NET_ORDER)} EUR</b>
                  </p>
                </div>
              </div>

              {/* 3. The ERP: the draft order, the price check, the approved order. */}
              <div className="oo-obj" data-oo="erp">
                <div className="oo-win oo-erp">
                  <Bar title={t.erp} sub={t.erpDoc}>
                    <span className="oo-status">
                      <em className="oo-chip oo-chip-gold oo-st-draft">{t.draft}</em>
                      <em className="oo-chip oo-chip-green oo-st-ok">
                        <Tick />
                        {t.approved}
                      </em>
                    </span>
                  </Bar>
                  <div className="oo-fields">
                    {[
                      [t.custK, t.customer],
                      [t.custNo, "10482"],
                      [t.ref, "2026-1043"],
                      [t.deliv, t.day],
                    ].map(([label, value], i) => (
                      <p key={label} className="oo-field" style={at(i)}>
                        <span>{label}</span>
                        <b>
                          <i>{value}</i>
                        </b>
                      </p>
                    ))}
                  </div>
                  <div className="oo-erow oo-ehead">
                    <span>#</span>
                    <span>{t.item}</span>
                    <span>{t.desc}</span>
                    <span>{t.qty}</span>
                    <span>{t.price}</span>
                    <span>{t.total}</span>
                    <span />
                  </div>
                  {LINES.map(([code, qty, price], i) => (
                    <div key={code} className={clsx("oo-eline", i >= PHONE_LINES && "oo-rest")} style={at(i)}>
                      {i === FLAG && <i className="oo-flag" />}
                      <div className="oo-erow">
                        <span>{i + 1}</span>
                        <span>{code}</span>
                        <span>{t.items[i]}</span>
                        <span>{qty}</span>
                        <span>{i === FLAG ? <Swap before={m(price)} after={m(LIST_PRICE)} /> : m(price)}</span>
                        <span>{i === FLAG ? <Swap before={m(qty * price)} after={m(qty * LIST_PRICE)} /> : m(qty * price)}</span>
                        <span className="oo-chk">
                          {i === FLAG ? (
                            <>
                              <em className="oo-diff">
                                ≠ <u>{t.list} </u>
                                {m(LIST_PRICE)}
                              </em>
                              <i className="oo-ok oo-ok-late">
                                <Tick />
                              </i>
                            </>
                          ) : (
                            <i className="oo-ok">
                              <Tick />
                            </i>
                          )}
                        </span>
                      </div>
                    </div>
                  ))}
                  <p className="oo-more oo-more-erp">{t.more}</p>
                  <p className="oo-enet">
                    <span>{t.lines}</span>
                    <span>
                      {t.net}
                      <b>
                        <Swap before={m(NET_ORDER)} after={m(NET_LIST)} />
                      </b>
                      EUR
                    </span>
                  </p>
                </div>
              </div>

              {/* 4. The one thing that needs a person. */}
              <div className="oo-obj" data-oo="card">
                <div className="oo-win oo-card">
                  <p className="oo-card-top">
                    <span className="oo-old">
                      <i className="oo-dot" />
                      {t.needs}
                    </span>
                    <span className="oo-new">
                      <i className="oo-dot" />
                      {t.approved}
                    </span>
                  </p>
                  <p className="oo-card-h">{t.order}</p>
                  <p className="oo-card-li">
                    <i className="oo-ic oo-ic-ok">
                      <Tick />
                    </i>
                    <span>{t.cardOk}</span>
                  </p>
                  <div className="oo-card-li oo-card-l7">
                    <p className="oo-old">
                      <i className="oo-ic oo-ic-warn">!</i>
                      <span>
                        <b>{t.cardL7}</b>
                        <small>{t.cardL7b}</small>
                      </span>
                    </p>
                    <p className="oo-new">
                      <i className="oo-ic oo-ic-ok">
                        <Tick />
                      </i>
                      <span>
                        <b>{t.cardL7ok}</b>
                        <small>{m(LIST_PRICE)} EUR</small>
                      </span>
                    </p>
                  </div>
                  <p className="oo-choice">
                    <span className="oo-btn">{t.keep}</span>
                    <span className="oo-btn oo-btn-use">{t.use}</span>
                  </p>
                  <p className="oo-approve">
                    <span className="oo-old">{t.approve}</span>
                    <span className="oo-new">
                      <Tick />
                      {t.approved}
                    </span>
                  </p>
                  <svg className="oo-cursor" viewBox="0 0 24 24">
                    <path d="M5 3.2v16.4l4.4-4 2.8 6.2 2.9-1.3-2.8-6.1h6.1z" fill="#f5f0e8" stroke="#0a0a0a" strokeWidth={1.5} strokeLinejoin="round" />
                  </svg>
                </div>
              </div>

              {/* 5. What is prepared once the order is approved. */}
              <div className="oo-obj" data-oo="outs">
                <div className="oo-outs">
                  <div className="oo-win oo-out" style={at(0)}>
                    <p className="oo-out-k">{t.wh}</p>
                    <p className="oo-out-h">{t.order}</p>
                    <p className="oo-out-s">{t.whSub}</p>
                    <em className="oo-chip oo-chip-green">
                      <Tick />
                      {t.ready}
                    </em>
                  </div>
                  <div className="oo-win oo-out" style={at(1)}>
                    <p className="oo-out-k">{t.acc}</p>
                    <p className="oo-out-h">{t.invHead}</p>
                    <p className="oo-out-s">{t.invSub}</p>
                    <em className="oo-chip oo-chip-amber">{t.draftNeeds}</em>
                  </div>
                  <div className="oo-win oo-out oo-reply" style={at(2)}>
                    <p className="oo-out-k">{t.replyTo}</p>
                    <em className="oo-chip oo-chip-gold">{t.drafted}</em>
                    <p className="oo-reply-text">{t.replyBody}</p>
                    <p className="oo-send">
                      <span className="oo-btn">{t.send}</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="oo-foot">
            <ol className="oo-caps">
              {t.steps.map((step, i) => (
                <li key={step} className={clsx("oo-cap", i === 0 && "is-on")}>
                  {step.startsWith("VALOR ") ? (
                    <span>
                      <span className="text-gold">VALOR</span>
                      {step.slice(5)}
                    </span>
                  ) : (
                    <span>{step}</span>
                  )}
                </li>
              ))}
            </ol>
            <div className="oo-ticks" aria-hidden="true">
              {t.steps.map((step, i) => (
                <i key={step} className={clsx("oo-tick", i === 0 && "is-on")} />
              ))}
            </div>
            <p className="oo-example">{t.example}</p>
          </div>
        </div>
      </OneOrderScroll>

      <Container>
        <Reveal className="flex flex-wrap items-center justify-between gap-x-10 gap-y-4 pb-16 pt-10 md:pb-20 md:pt-12">
          <p className="flex items-start gap-3 text-[1.0625rem] leading-relaxed text-cream/85">
            <IconShield className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
            {t.approveLine}
          </p>
          <Link
            href={href(locale, "/how-it-works")}
            className="group inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-medium text-gold transition-colors hover:text-gold-light"
          >
            {t.how}
            <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">
              →
            </span>
          </Link>
        </Reveal>
      </Container>
    </Section>
  );
}
