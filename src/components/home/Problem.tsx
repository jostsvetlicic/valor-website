"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";
import { IconChat, IconDocument, IconMail } from "@/components/Icons";
import { href, type Dict, type Locale } from "@/i18n";
import { clsx } from "@/lib/clsx";
import { prefersReducedMotion } from "@/lib/motion";

const icons = [IconMail, IconDocument, IconChat];

type Mail = { from: string; subject: string; kind: 0 | 1 | 2; time: string };

const copy: Dict<{
  title: [string, string];
  intro: string;
  inbox: string;
  unread: string;
  sample: string;
  before: string;
  after: string;
  handled: string[];
  allDone: string;
  pains: { title: string; text: string }[];
  mails: Mail[];
  stepsTitle: string;
  steps: { title: string; text: string }[];
  demo: string;
  how: string;
}> = {
  en: {
    title: ["Your tools don't talk to each other.", "Your team fills the gap."],
    intro:
      "A normal Monday morning: orders, invoices and questions come in, and someone types each one into the right system. Switch to With VALOR and watch the same inbox.",
    inbox: "Inbox",
    unread: "unread",
    sample: "Example inbox, fictional senders.",
    before: "Today",
    after: "With VALOR",
    handled: ["Draft order in ERP", "Checked, ready to book", "Answered with status"],
    allDone: "Inbox clear. 2 items wait for a person to approve.",
    pains: [
      { title: "Orders retyped into the ERP", text: "Every order email and PDF is typed in line by line, by hand." },
      { title: "Documents checked line by line", text: "Invoices, delivery notes and customs papers compared against each other." },
      { title: "The same questions, answered one by one", text: "Where is my delivery? Did you get my payment? Every day, again." },
    ],
    mails: [
      { from: "Purchasing, Customer A", subject: "Order 2026-1043, 14 lines attached", kind: 0, time: "07:52" },
      { from: "Supplier B", subject: "Invoice and delivery note 7781", kind: 1, time: "08:03" },
      { from: "Customer C", subject: "Where is our delivery?", kind: 2, time: "08:10" },
      { from: "Purchasing, Customer D", subject: "Order update, see PDF", kind: 0, time: "08:24" },
      { from: "Freight partner", subject: "Customs documents for shipment 512", kind: 1, time: "08:31" },
      { from: "Customer E", subject: "Did you receive our payment?", kind: 2, time: "08:47" },
      { from: "Customer F", subject: "Repeat order, same as last month", kind: 0, time: "09:05" },
    ],
    stepsTitle: "How VALOR handles it",
    steps: [
      { title: "It reads", text: "The agent opens the email and the attachment, whatever the format." },
      { title: "It drafts", text: "Orders, checks and replies are prepared directly in your ERP and inbox." },
      { title: "You approve", text: "A person on your team confirms. Nothing is sent without them." },
    ],
    demo: "Try it on a sample document",
    how: "How it works, step by step",
  },
  sl: {
    title: ["Vaša orodja se med seboj ne pogovarjajo.", "Vrzel zapolnjuje vaša ekipa."],
    intro:
      "Običajno ponedeljkovo jutro: prihajajo naročila, računi in vprašanja, nekdo pa vsakega vtipka v pravi sistem. Preklopite na Z VALOR in poglejte isti nabiralnik.",
    inbox: "Prejeto",
    unread: "neprebranih",
    sample: "Primer nabiralnika, izmišljeni pošiljatelji.",
    before: "Danes",
    after: "Z VALOR",
    handled: ["Osnutek naročila v ERP", "Preverjeno, pripravljeno za knjiženje", "Odgovorjeno s stanjem"],
    allDone: "Nabiralnik je prazen. 2 zadevi čakata na potrditev osebe.",
    pains: [
      { title: "Naročila, pretipkana v ERP", text: "Vsako naročilo iz e-pošte in PDF se vtipka ročno, vrstico za vrstico." },
      { title: "Dokumenti, preverjeni vrstico za vrstico", text: "Računi, dobavnice in carinski dokumenti, primerjani med seboj." },
      { title: "Ista vprašanja, odgovorjena eno za drugim", text: "Kje je moja dostava? Ste prejeli plačilo? Vsak dan znova." },
    ],
    mails: [
      { from: "Nabava, kupec A", subject: "Naročilo 2026-1043, 14 vrstic v prilogi", kind: 0, time: "07:52" },
      { from: "Dobavitelj B", subject: "Račun in dobavnica 7781", kind: 1, time: "08:03" },
      { from: "Kupec C", subject: "Kje je naša dostava?", kind: 2, time: "08:10" },
      { from: "Nabava, kupec D", subject: "Sprememba naročila, glejte PDF", kind: 0, time: "08:24" },
      { from: "Špediter", subject: "Carinski dokumenti za pošiljko 512", kind: 1, time: "08:31" },
      { from: "Kupec E", subject: "Ste prejeli naše plačilo?", kind: 2, time: "08:47" },
      { from: "Kupec F", subject: "Ponovno naročilo, enako kot prejšnji mesec", kind: 0, time: "09:05" },
    ],
    stepsTitle: "Kako to uredi VALOR",
    steps: [
      { title: "Prebere", text: "Agent odpre e-pošto in prilogo, v kateri koli obliki." },
      { title: "Pripravi", text: "Naročila, preverjanja in odgovori so pripravljeni neposredno v vašem ERP in nabiralniku." },
      { title: "Vi potrdite", text: "Potrdi oseba iz vaše ekipe. Brez nje se nič ne pošlje." },
    ],
    demo: "Preizkusite na vzorčnem dokumentu",
    how: "Kako deluje, korak za korakom",
  },
};

const CORAL = "#e0795a";

/**
 * The problem and the answer in one place. An example inbox sits next to the
 * three jobs it creates; when it scrolls into view it switches itself from
 * "Today" to "With VALOR" and works through the mail, so the answer is shown
 * rather than announced. Under it, the three steps of how that happens.
 */
export default function Problem({ locale = "en" }: { locale?: Locale }) {
  const t = copy[locale];
  const total = t.mails.length;
  const [active, setActive] = useState<number | null>(null);
  const [withValor, setWithValor] = useState(false);
  const [done, setDone] = useState(0);
  const timers = useRef<number[]>([]);
  const inboxRef = useRef<HTMLDivElement>(null);
  // Once the visitor uses the switch, the inbox stops switching by itself.
  const touched = useRef(false);

  const clear = () => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  };

  // "With VALOR" works through the inbox one email at a time.
  const play = useCallback(
    (on: boolean) => {
      clear();
      setWithValor(on);
      if (!on) {
        setDone(0);
        return;
      }
      if (prefersReducedMotion()) {
        setDone(total);
        return;
      }
      setDone(0);
      for (let i = 0; i < total; i++) {
        timers.current.push(window.setTimeout(() => setDone(i + 1), 350 + i * 420));
      }
    },
    [total],
  );

  // Plays by itself each time the inbox comes into view, and resets when it leaves.
  useEffect(() => {
    const el = inboxRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    let wait = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        window.clearTimeout(wait);
        if (touched.current) return;
        if (entry.isIntersecting) wait = window.setTimeout(() => play(true), 1500);
        else play(false);
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(wait);
      clear();
    };
  }, [play]);

  const unread = total - done;

  return (
    <Section id="problem" tone="void" className="py-20 md:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* The statement and the three jobs the inbox creates */}
          <div className="min-w-0">
            <Reveal>
              <h2 className="font-display t-section text-cream">
                {t.title[0]} <span className="text-cream/55">{t.title[1]}</span>
              </h2>
              <p className="mt-5 max-w-xl t-lead text-grey">{t.intro}</p>
            </Reveal>

            <RevealGroup as="ul" stagger={0.08} className="mt-9 border-b border-cream/[0.1]">
              {t.pains.map((p, i) => {
                const Icon = icons[i];
                const on = !withValor && active === i;
                const count = t.mails.filter((m) => m.kind === i).length;
                const kindDone = withValor && t.mails.every((m, idx) => m.kind !== i || idx < done);
                return (
                  <RevealItem as="li" key={p.title}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onMouseEnter={() => setActive(i)}
                      onMouseLeave={() => setActive(null)}
                      onFocus={() => setActive(i)}
                      onBlur={() => setActive(null)}
                      onClick={() => setActive(active === i ? null : i)}
                      className="group flex w-full items-start gap-4 border-t border-cream/[0.1] py-5 text-left"
                    >
                      <span
                        className={clsx(
                          "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors duration-300",
                          kindDone
                            ? "border-emerald-400/50 bg-emerald-400/10 text-emerald-400"
                            : on
                              ? "border-[#e0795a] bg-[#e0795a] text-obsidian"
                              : "border-[#e0795a]/40 text-[#e0795a]",
                        )}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-display text-lg font-semibold leading-snug text-cream md:text-xl">{p.title}</span>
                        <span className="mt-1 block text-[0.95rem] leading-relaxed text-grey">{p.text}</span>
                      </span>
                      <span
                        aria-hidden="true"
                        className={clsx(
                          "mt-1 shrink-0 font-mono text-sm transition-colors duration-300",
                          kindDone ? "text-emerald-400" : "text-[#e0795a]",
                        )}
                      >
                        {kindDone ? "✓" : `×${count}`}
                      </span>
                    </button>
                  </RevealItem>
                );
              })}
            </RevealGroup>
          </div>

          {/* The inbox, with a Today / With VALOR switch. min-w-0 lets long
              subjects truncate instead of widening the column on phones. */}
          <Reveal className="min-w-0">
            <div ref={inboxRef}>
              <div role="group" aria-label={t.inbox} className="mb-4 inline-flex rounded-full border border-cream/[0.12] bg-charcoal p-1">
                {[false, true].map((on) => (
                  <button
                    key={String(on)}
                    type="button"
                    aria-pressed={withValor === on}
                    onClick={() => {
                      touched.current = true;
                      play(on);
                    }}
                    className={clsx(
                      "rounded-full px-5 py-2 text-sm font-semibold transition-colors duration-300",
                      withValor === on
                        ? on
                          ? "bg-emerald-400 text-obsidian"
                          : "bg-[#e0795a] text-obsidian"
                        : "text-grey hover:text-cream",
                    )}
                  >
                    {on ? t.after : t.before}
                  </button>
                ))}
              </div>
              <div className="overflow-hidden rounded-3xl border border-cream/[0.1] bg-charcoal shadow-[0_40px_120px_-50px_rgba(0,0,0,0.9)]">
                <div className="flex items-center justify-between border-b border-cream/[0.08] px-5 py-4">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: CORAL, opacity: 0.8 }} aria-hidden="true" />
                    <span className="h-2.5 w-2.5 rounded-full bg-gold/60" aria-hidden="true" />
                    <span className="h-2.5 w-2.5 rounded-full bg-cream/20" aria-hidden="true" />
                    <span className="ml-3 text-sm font-semibold text-cream">{t.inbox}</span>
                  </div>
                  <span
                    className={clsx(
                      "rounded-full px-2.5 py-1 font-mono text-xs transition-colors duration-300",
                      unread === 0 ? "bg-emerald-400/15 text-emerald-400" : "bg-[#e0795a]/15 text-[#e0795a]",
                    )}
                  >
                    {unread} {t.unread}
                  </span>
                </div>
                <ul>
                  {t.mails.map((m, i) => {
                    const handled = withValor && i < done;
                    const lit = !withValor && active === m.kind;
                    const dim = !withValor && active !== null && !lit;
                    return (
                      <li
                        key={m.subject}
                        className={clsx(
                          "flex items-center gap-4 border-b border-cream/[0.05] px-5 py-3.5 transition-[background-color,opacity] duration-300 last:border-b-0",
                          lit && "bg-[#e0795a]/10",
                          dim && "opacity-35",
                          handled && "bg-emerald-400/[0.05]",
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={clsx(
                            "flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[0.6rem] font-bold transition-colors duration-300",
                            handled ? "bg-emerald-400 text-obsidian" : lit ? "bg-[#e0795a] text-transparent" : "bg-transparent text-transparent",
                          )}
                        >
                          {handled ? "✓" : <span className={clsx("h-2 w-2 rounded-full", lit ? "bg-[#e0795a]" : "bg-gold/70")} />}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className={clsx("block truncate text-sm font-semibold transition-colors", handled ? "text-cream/60" : "text-cream")}>
                            {m.from}
                          </span>
                          <span className="block truncate text-sm text-grey">{m.subject}</span>
                        </span>
                        {handled ? (
                          <span
                            className="enter hidden shrink-0 rounded-full bg-emerald-400/15 px-2 py-0.5 text-[0.7rem] font-medium text-emerald-400 sm:inline"
                            style={{ "--enter-y": "0px", "--enter-duration": "0.3s" } as React.CSSProperties}
                          >
                            {t.handled[m.kind]}
                          </span>
                        ) : (
                          <span className="shrink-0 font-mono text-xs text-grey">{m.time}</span>
                        )}
                      </li>
                    );
                  })}
                </ul>
                <p className="border-t border-cream/[0.08] px-5 py-3 text-xs text-grey" aria-live="polite">
                  {withValor && unread === 0 ? <span className="text-emerald-400">{t.allDone}</span> : t.sample}
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* How that happens: read, draft, approve */}
        <div className="mt-20 md:mt-24">
          <Reveal as="h3" className="font-display t-subhead text-cream">
            {t.stepsTitle}
          </Reveal>
          <RevealGroup as="ol" stagger={0.1} className="mt-7 grid gap-x-10 gap-y-8 md:grid-cols-3">
            {t.steps.map((s, i) => (
              <RevealItem as="li" key={s.title} className="border-t border-cream/[0.14] pt-6">
                <span className="font-mono text-sm text-gold">{i + 1}</span>
                <h4 className="mt-3 font-display text-2xl font-semibold text-cream">{s.title}</h4>
                <p className="mt-2 max-w-sm text-[0.95rem] leading-relaxed text-grey">{s.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
          <Reveal className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href={href(locale, "/demo")}
              className="group inline-flex items-center gap-2 rounded-full border border-cream/25 px-6 py-3 text-[0.9375rem] font-medium text-cream transition-colors hover:border-gold hover:text-gold"
            >
              {t.demo}
              <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">
                →
              </span>
            </Link>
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
        </div>
      </Container>
    </Section>
  );
}
