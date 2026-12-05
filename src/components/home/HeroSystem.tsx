"use client";

import { useEffect, useRef, useState } from "react";
import Sparkle from "@/components/Sparkle";
import { IconChat, IconDocument, IconMail, IconShield, IconWorkflow } from "@/components/Icons";
import type { Dict, Locale } from "@/i18n";

/**
 * The homepage hero's live picture of what VALOR does: three example jobs
 * arrive (an order email, an invoice PDF, a WhatsApp question), pass through
 * VALOR and land in the client's own systems, each waiting for a person to
 * approve it. Fictional senders and numbers, the same ones as the example
 * inbox further down the page.
 *
 * All motion is CSS (see "Homepage hero: the live system" in globals.css), so
 * it plays even before the page hydrates. This script only measures where the
 * cards sit and draws the lines between them, and pauses everything while the
 * panel is off screen.
 */

type Flow = {
  channel: string;
  time: string;
  subject: string;
  from: string;
  verb: string;
  dest: string;
  result: string;
  detail: string;
};

const inIcons = [IconMail, IconDocument, IconChat];
const outIcons = [IconWorkflow, IconDocument, IconChat];

const copy: Dict<{
  aria: string;
  incoming: string;
  outgoing: string;
  wait: string;
  ok: string;
  example: string;
  approve: string;
  flows: Flow[];
}> = {
  en: {
    aria: "Example: an order email, an invoice PDF and a WhatsApp question arrive. VALOR reads them and prepares a draft order, a checked invoice and a reply, each waiting for a person to approve it.",
    incoming: "Incoming",
    outgoing: "In your systems",
    wait: "Needs approval",
    ok: "Approved",
    example: "Example with fictional senders and numbers.",
    approve: "Nothing is sent without a person on your team approving it.",
    flows: [
      {
        channel: "Email",
        time: "07:52",
        subject: "Order 2026-1043, 14 lines attached",
        from: "Purchasing, Customer A",
        verb: "Reading the order",
        dest: "ERP",
        result: "Draft order 2026-1043",
        detail: "14 lines entered",
      },
      {
        channel: "PDF",
        time: "08:03",
        subject: "Invoice and delivery note 7781",
        from: "Supplier B",
        verb: "Matching invoice and delivery note",
        dest: "ERP",
        result: "Invoice 7781 checked",
        detail: "Matches the delivery note",
      },
      {
        channel: "WhatsApp",
        time: "08:10",
        subject: "Where is our delivery?",
        from: "Customer C",
        verb: "Looking up the delivery",
        dest: "WhatsApp",
        result: "Reply drafted",
        detail: "With the delivery status",
      },
    ],
  },
  sl: {
    aria: "Primer: prispejo e-pošta z naročilom, PDF z računom in vprašanje po WhatsAppu. VALOR jih prebere in pripravi osnutek naročila, preverjen račun in odgovor, vsak čaka na potrditev osebe.",
    incoming: "Prihaja",
    outgoing: "V vaših sistemih",
    wait: "Čaka potrditev",
    ok: "Potrjeno",
    example: "Primer z izmišljenimi pošiljatelji in številkami.",
    approve: "Brez potrditve osebe iz vaše ekipe se nič ne pošlje.",
    flows: [
      {
        channel: "E-pošta",
        time: "07:52",
        subject: "Naročilo 2026-1043, 14 vrstic v prilogi",
        from: "Nabava, kupec A",
        verb: "Bere naročilo",
        dest: "ERP",
        result: "Osnutek naročila 2026-1043",
        detail: "14 vrstic vnesenih",
      },
      {
        channel: "PDF",
        time: "08:03",
        subject: "Račun in dobavnica 7781",
        from: "Dobavitelj B",
        verb: "Primerja račun in dobavnico",
        dest: "ERP",
        result: "Račun 7781 preverjen",
        detail: "Ujema se z dobavnico",
      },
      {
        channel: "WhatsApp",
        time: "08:10",
        subject: "Kje je naša dostava?",
        from: "Kupec C",
        verb: "Preverja stanje dostave",
        dest: "WhatsApp",
        result: "Odgovor pripravljen",
        detail: "S stanjem dostave",
      },
    ],
  },
};

type Geo = { w: number; h: number; ins: string[]; outs: string[] };
type Box = { x: number; y: number; w: number; h: number };

/** Position inside `root`, from layout offsets (so running transforms don't count). */
function boxIn(el: HTMLElement, root: HTMLElement): Box {
  let x = 0;
  let y = 0;
  let node: HTMLElement | null = el;
  while (node && node !== root) {
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return { x, y, w: el.offsetWidth, h: el.offsetHeight };
}

const r1 = (n: number) => Math.round(n * 10) / 10;
/** An S curve leaving and arriving horizontally. */
const curveX = (x1: number, y1: number, x2: number, y2: number) => {
  const k = (x2 - x1) * 0.55;
  return `M${r1(x1)} ${r1(y1)}C${r1(x1 + k)} ${r1(y1)} ${r1(x2 - k)} ${r1(y2)} ${r1(x2)} ${r1(y2)}`;
};
/** An S curve leaving and arriving vertically. */
const curveY = (x1: number, y1: number, x2: number, y2: number) => {
  const k = (y2 - y1) * 0.55;
  return `M${r1(x1)} ${r1(y1)}C${r1(x1)} ${r1(y1 + k)} ${r1(x2)} ${r1(y2 - k)} ${r1(x2)} ${r1(y2)}`;
};

const flowVar = (i: number) => ({ "--f": i }) as React.CSSProperties;

export default function HeroSystem({ locale = "en" }: { locale?: Locale }) {
  const t = copy[locale];
  const stageRef = useRef<HTMLDivElement>(null);
  const coreRef = useRef<HTMLDivElement>(null);
  const inRefs = useRef<(HTMLLIElement | null)[]>([]);
  const outRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [geo, setGeo] = useState<Geo | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const core = coreRef.current;
    if (!stage || !core) return;

    const measure = () => {
      const c = boxIn(core, stage);
      const cx = c.x + c.w / 2;
      const cy = c.y + c.h / 2;
      const ins: string[] = [];
      const outs: string[] = [];
      inRefs.current.forEach((el, i) => {
        if (!el) return;
        const b = boxIn(el, stage);
        const spread = (i - 1) * 9;
        // Side by side on wide screens, stacked above the core on narrow ones.
        ins.push(
          b.x + b.w <= c.x
            ? curveX(b.x + b.w, b.y + b.h / 2, c.x - 5, cy + spread)
            : curveY(b.x + b.w / 2, b.y + b.h, cx + spread, c.y - 5),
        );
      });
      const firstOut = outRefs.current[0];
      const listTop = firstOut ? boxIn(firstOut, stage).y : c.y + c.h;
      outRefs.current.forEach((el, i) => {
        if (!el) return;
        const b = boxIn(el, stage);
        const spread = (i - 1) * 9;
        outs.push(
          b.x >= c.x + c.w
            ? curveX(c.x + c.w + 5, cy + spread, b.x, b.y + b.h / 2)
            : curveY(cx, c.y + c.h + 5, cx, listTop),
        );
      });
      const next: Geo = { w: stage.clientWidth, h: stage.clientHeight, ins, outs };
      setGeo((prev) => (prev && JSON.stringify(prev) === JSON.stringify(next) ? prev : next));
    };

    // Fires once on observe, then on every size change (fonts, viewport).
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    document.fonts?.ready.then(measure).catch(() => {});

    const io = new IntersectionObserver(([entry]) => {
      stage.toggleAttribute("data-paused", !entry.isIntersecting);
    });
    io.observe(stage);

    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <figure
      className="hs relative overflow-hidden rounded-[1.75rem] border border-cream/[0.11] bg-[linear-gradient(180deg,#161616_0%,#0d0d0d_100%)] p-4 shadow-[inset_0_1px_0_rgba(245,240,232,0.07),0_50px_120px_-70px_rgba(0,0,0,1)] sm:p-5 lg:p-6"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[12%] top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent"
      />
      {/* The moving picture is one image with a written description; the
          caption under it stays ordinary text. */}
      <div ref={stageRef} role="img" aria-label={t.aria} className="relative">
        {geo && (
          <svg
            className="hs-wires pointer-events-none absolute inset-0 h-full w-full"
            viewBox={`0 0 ${geo.w} ${geo.h}`}
            preserveAspectRatio="none"
            fill="none"
          >
            {geo.ins.map((d, i) => (
              <g key={`in-${i}`} style={flowVar(i)}>
                <path d={d} className="hs-wire" />
                <path d={d} className="hs-anim hs-wire-hot hs-hot-in" />
                <path d={d} pathLength={100} className="hs-anim hs-comet hs-comet-tail hs-comet-in" />
                <path d={d} pathLength={100} className="hs-anim hs-comet hs-comet-head hs-comet-in" />
              </g>
            ))}
            {geo.outs.map((d, i) => (
              <g key={`out-${i}`} style={flowVar(i)}>
                <path d={d} className="hs-wire" />
                <path d={d} className="hs-anim hs-wire-hot hs-hot-out" />
                <path d={d} pathLength={100} className="hs-anim hs-comet hs-comet-tail hs-comet-out" />
                <path d={d} pathLength={100} className="hs-anim hs-comet hs-comet-head hs-comet-out" />
              </g>
            ))}
          </svg>
        )}

        <div className="relative grid gap-y-12 lg:grid-cols-[minmax(0,27rem)_minmax(11rem,1fr)_minmax(0,27rem)] lg:gap-x-14 lg:gap-y-0">
          {/* What arrives */}
          <div className="flex flex-col">
            <p className="label-quiet mb-3">{t.incoming}</p>
            <ul className="grid flex-1 grid-cols-3 gap-2 lg:grid-cols-1 lg:grid-rows-3 lg:gap-3">
              {t.flows.map((f, i) => {
                const Icon = inIcons[i];
                return (
                  <li
                    key={f.subject}
                    ref={(el) => {
                      inRefs.current[i] = el;
                    }}
                    style={flowVar(i)}
                    className="rounded-2xl border border-dashed border-cream/[0.07]"
                  >
                    <div className="hs-anim hs-in-card flex h-full flex-col items-center gap-2 rounded-2xl border border-cream/[0.13] bg-[#1a1a1a] px-2 py-3 text-center md:flex-row md:gap-3 md:px-4 md:text-left">
                      <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cream/[0.07] text-cream/85">
                        <Icon className="h-[1.125rem] w-[1.125rem]" />
                        <span className="hs-anim hs-in-dot absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border-2 border-[#1a1a1a] bg-gold" />
                        <span className="hs-anim hs-in-check absolute -right-1.5 -top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-emerald-400 text-[0.5rem] font-bold leading-none text-obsidian">
                          ✓
                        </span>
                      </span>
                      <span className="min-w-0 md:flex-1">
                        <span className="flex items-center justify-center gap-2 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-cream/75 md:justify-between">
                          {f.channel}
                          <span className="hidden font-mono font-normal normal-case tracking-normal text-cream/65 md:inline">
                            {f.time}
                          </span>
                        </span>
                        <span className="mt-0.5 hidden truncate text-sm font-semibold text-cream md:block">{f.subject}</span>
                        <span className="hidden truncate text-xs text-cream/70 md:block">{f.from}</span>
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* VALOR in the middle */}
          <div className="flex flex-col items-center justify-center lg:pt-7">
            <div className="relative">
              <div ref={coreRef} className="relative flex h-[4.5rem] w-[4.5rem] items-center justify-center lg:h-32 lg:w-32">
                <span className="hs-core-ping absolute inset-0 rounded-full border border-gold/70" />
                <svg viewBox="0 0 100 100" fill="none" className="hs-orbit absolute inset-0 h-full w-full">
                  <circle cx="50" cy="50" r="49" stroke="currentColor" strokeWidth="0.75" strokeDasharray="1.5 6" className="text-gold/60" />
                </svg>
                <span className="flex h-[74%] w-[74%] items-center justify-center rounded-full border border-gold/50 bg-[radial-gradient(circle_at_50%_30%,#211a0d_0%,#0e0c08_70%)]">
                  <Sparkle className="hs-core-star h-[44%] w-[44%]" />
                </span>
              </div>
              {/* Phones: name left of the mark, what it is doing right of it. */}
              <span className="absolute right-full top-1/2 mr-3 -translate-y-1/2 text-sm font-semibold tracking-[0.18em] text-cream lg:hidden">
                VALOR
              </span>
              <span className="absolute left-full top-1/2 ml-3 grid w-[7.5rem] -translate-y-1/2 text-xs leading-snug text-cream/70 lg:hidden">
                {t.flows.map((f, i) => (
                  <span key={f.verb} style={flowVar(i)} className="hs-anim hs-core-label col-start-1 row-start-1 self-center">
                    {f.verb}
                  </span>
                ))}
              </span>
            </div>
            <p className="mt-3 hidden text-sm font-semibold tracking-[0.18em] text-cream lg:block">VALOR</p>
            <div className="mt-1 hidden h-9 w-44 grid-cols-1 text-center text-xs leading-snug text-cream/70 lg:grid">
              {t.flows.map((f, i) => (
                <span key={f.verb} style={flowVar(i)} className="hs-anim hs-core-label col-start-1 row-start-1">
                  {f.verb}
                </span>
              ))}
            </div>
          </div>

          {/* What lands in the client's systems */}
          <div className="flex flex-col">
            <p className="label-quiet mb-3">{t.outgoing}</p>
            <ul className="grid flex-1 gap-2.5 lg:grid-rows-3 lg:gap-3">
              {t.flows.map((f, i) => {
                const Icon = outIcons[i];
                return (
                  <li
                    key={f.result}
                    ref={(el) => {
                      outRefs.current[i] = el;
                    }}
                    style={flowVar(i)}
                    className="relative rounded-2xl border border-cream/[0.13] bg-[#1a1a1a]"
                  >
                    <span className="hs-anim hs-out-flash pointer-events-none absolute -inset-px rounded-2xl border border-gold" />
                    {/* The placeholder and the result swap by sliding inside this
                        clipped box, so the text is never half faded. */}
                    <div className="relative h-full overflow-hidden rounded-[inherit]">
                    <div className="hs-anim hs-out-skel absolute inset-0 flex items-center gap-3 px-4">
                      <span className="h-9 w-9 shrink-0 rounded-xl bg-cream/[0.05]" />
                      <span className="flex-1 space-y-2">
                        <span className="block h-2 w-1/3 rounded-full bg-cream/[0.07]" />
                        <span className="block h-2 w-3/5 rounded-full bg-cream/[0.05]" />
                      </span>
                    </div>
                    <div className="hs-anim hs-out-body relative flex h-full items-center gap-3 px-4 py-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-400/[0.12] text-emerald-400">
                        <Icon className="h-[1.125rem] w-[1.125rem]" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center justify-between gap-2">
                          <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-cream/75">{f.dest}</span>
                          <span className="grid shrink-0 justify-items-end">
                            <span className="hs-anim hs-pill-wait col-start-1 row-start-1 whitespace-nowrap rounded-full border border-gold/50 px-2 py-0.5 text-[0.6875rem] font-medium text-gold">
                              {t.wait}
                            </span>
                            <span className="hs-anim hs-pill-ok col-start-1 row-start-1 whitespace-nowrap rounded-full bg-emerald-400 px-2 py-0.5 text-[0.6875rem] font-semibold text-obsidian">
                              ✓ {t.ok}
                            </span>
                          </span>
                        </span>
                        <span className="mt-0.5 block truncate text-sm font-semibold text-cream">{f.result}</span>
                        <span className="block truncate text-xs text-cream/70">{f.detail}</span>
                      </span>
                    </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      <figcaption className="mt-4 flex flex-col gap-2 border-t border-cream/[0.07] pt-3.5 text-xs text-cream/55 sm:flex-row sm:items-center sm:justify-between lg:mt-5">
        <span>{t.example}</span>
        <span className="flex items-center gap-2 text-cream/80">
          <IconShield className="h-4 w-4 shrink-0 text-gold" />
          {t.approve}
        </span>
      </figcaption>
    </figure>
  );
}
