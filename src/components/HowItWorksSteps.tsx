"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Reveal } from "@/components/Reveal";
import type { HowStep } from "@/content/howItWorks";

/**
 * The six steps as one compact list (the same pattern as the timeline on
 * /process): a numbered dot per step on a line that fills with gold as the
 * page scrolls, the step's text next to it and its three facts beside that.
 * Nothing is pinned, so the page is as long as its text.
 */
export default function HowItWorksSteps({ steps }: { steps: HowStep[] }) {
  return (
    <ol>
      {steps.map((s, i) => (
        <Step key={s.title} step={s} number={i + 1} last={i === steps.length - 1} />
      ))}
    </ol>
  );
}

function Step({ step, number, last }: { step: HowStep; number: number; last: boolean }) {
  const ref = useRef<HTMLLIElement>(null);
  // This step's piece of the line fills while the step crosses the lower
  // middle of the screen; the next step's piece takes over where it ends.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 65%", "end 65%"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <li ref={ref} className="relative grid grid-cols-[auto_minmax(0,1fr)] gap-5 pb-12 last:pb-0 md:gap-10 md:pb-16">
      {/* The line to the next step: a faint track with a gold fill. It ends at the last dot. */}
      {!last && (
        <div aria-hidden="true" className="absolute bottom-0 left-[1.375rem] top-3 w-px bg-gold/15 md:left-8">
          <motion.div className="absolute inset-0 origin-top bg-gold" style={{ scaleY }} />
        </div>
      )}
      <span
        aria-hidden="true"
        className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 bg-charcoal font-display text-base text-gold md:h-16 md:w-16 md:text-xl"
      >
        {number}
      </span>

      <Reveal className="grid gap-6 pt-1 md:pt-3 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-14">
        <div>
          <h2 className="font-display text-2xl font-semibold text-cream md:text-[2rem] md:leading-tight">{step.title}</h2>
          <p className="mt-3 max-w-xl text-lg leading-relaxed text-grey">{step.text}</p>
        </div>
        <ul className="space-y-3 lg:border-l lg:border-cream/10 lg:pl-10 lg:pt-1.5">
          {step.detail.map((d) => (
            <li key={d} className="flex items-start gap-3 text-[1.0625rem] leading-snug text-cream/90">
              <span aria-hidden="true" className="mt-[0.15em] shrink-0 text-gold">
                ✓
              </span>
              {d}
            </li>
          ))}
        </ul>
      </Reveal>
    </li>
  );
}
