"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { processStepsByLocale } from "@/content/process";
import type { Locale } from "@/i18n";
import { Reveal } from "@/components/Reveal";
import InView from "@/components/system/InView";
import StepPicture from "@/components/process/StepPicture";

/**
 * The five steps in full, on the light sheet and across its whole width:
 * the step and how long it takes, what happens in it, and a small picture
 * of it. A gold line draws down the numbers as you scroll (scroll-linked
 * scaleY), and each step fades in as it scrolls into view.
 */
export default function ProcessTimeline({ locale = "en" }: { locale?: Locale }) {
  const processSteps = processStepsByLocale[locale];
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 65%", "end 65%"],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <ol ref={ref} className="relative">
      {/* connecting line: a faint track with a gold fill that draws down */}
      <div aria-hidden="true" className="absolute bottom-6 left-[1.375rem] top-6 w-px bg-obsidian/15 md:left-8">
        <motion.div className="absolute inset-x-0 top-0 h-full origin-top bg-[#b08a2e]" style={{ scaleY }} />
      </div>

      {processSteps.map((step, i) => (
        <li key={step.number} className="relative grid grid-cols-[auto_1fr] gap-x-5 pb-12 last:pb-0 md:gap-x-10 md:pb-14">
          <span className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full bg-obsidian font-display text-base text-gold md:h-16 md:w-16 md:text-xl">
            {step.number}
          </span>

          <Reveal className="grid min-w-0 gap-5 border-b border-obsidian/10 pb-12 pt-1 md:gap-7 md:pb-14 md:pt-3 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)_18rem] lg:items-start lg:gap-12 [li:last-child_&]:border-b-0 [li:last-child_&]:pb-0">
            <div>
              <h2 className="font-display text-2xl font-semibold text-obsidian md:text-3xl">{step.title}</h2>
              <p className="mt-3 inline-flex rounded-full bg-obsidian px-3.5 py-1.5 text-sm font-semibold text-gold">{step.duration}</p>
            </div>
            <p className="max-w-xl text-lg leading-relaxed text-obsidian/75 md:text-xl md:leading-relaxed">{step.body}</p>
            <InView amount={0.5} className="min-w-0 max-w-sm lg:-mt-3 lg:max-w-none">
              <StepPicture index={i} locale={locale} />
            </InView>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
