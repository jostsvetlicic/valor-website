"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Marks its element with data-on="1" each time it scrolls into view and
 * data-on="0" once it has left the screen. The system pictures (the "sy"
 * block in globals.css) read that mark: they build up when they are seen
 * and build up again on the next visit. Without JS the mark is never set
 * and every picture shows in its finished state.
 */
export default function InView({
  children,
  className,
  amount = 0.3,
}: {
  children: ReactNode;
  className?: string;
  /** Share of the element that has to be on screen before it plays. */
  amount?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    // Anything already on screen when JS arrives stays as it is, no flash.
    if (el.getBoundingClientRect().top >= window.innerHeight * 0.92) el.dataset.on = "0";
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) {
            el.dataset.on = "0";
          } else if (
            el.dataset.on === "0" &&
            (e.intersectionRatio >= amount || e.intersectionRect.height >= window.innerHeight * 0.45)
          ) {
            el.dataset.on = "1";
          }
        }
      },
      { threshold: [0, 0.1, 0.2, amount, 0.5] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [amount]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
