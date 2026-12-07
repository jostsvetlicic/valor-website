"use client";

import { useEffect, useRef, type ReactNode } from "react";

const STEPS = 6;
/** Share of the pinned scroll each step gets. The approval needs the longest look. */
const WEIGHTS = [0.8, 1, 1, 1.05, 1.35, 0.8];
/** The windows the camera frames at each step: two side by side on wide screens, one on narrow ones. */
const FOCUS_WIDE = [
  ["mail", "paper"],
  ["paper", "erp"],
  ["paper", "erp"],
  ["erp", "card"],
  ["erp", "card"],
  ["card", "outs"],
];
const FOCUS_NARROW = [["mail"], ["paper"], ["erp"], ["erp"], ["card"], ["outs"]];
/** The window VALOR's gold line has reached at each step (none while the order only arrives). */
const HEAD_WIDE = ["", "paper", "erp", "card", "card", "outs"];
const HEAD_NARROW = ["", "paper", "erp", "erp", "card", "outs"];
/** Seconds each step stays up when the story plays by itself (screens too short to pin). */
const AUTO_SECONDS = [3, 3.4, 3.2, 3.6, 5, 4.6];
/** Below this viewport height the stage is not pinned: the story plays on a timer instead. */
const MIN_PIN_HEIGHT = 560;

/**
 * Drives a scroll story (see StoryFrame, the stories built on it, and the
 * "one order" block in globals.css). While the stage is pinned, the scroll position picks one of
 * six steps; the script writes the step, which windows are in focus, where
 * the camera stands and how far the gold line has come. Everything that
 * moves is a CSS transition keyed to those values, so nothing is animated
 * frame by frame here. Steps play forwards and backwards, and again on each
 * visit to the section.
 */
export default function OneOrderScroll({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const stage = root.querySelector<HTMLElement>(".oo-stage");
    const board = root.querySelector<HTMLElement>(".oo-board");
    if (!stage || !board) return;

    const objs = new Map<string, HTMLElement>();
    root.querySelectorAll<HTMLElement>("[data-oo]").forEach((el) => {
      if (el.dataset.oo) objs.set(el.dataset.oo, el);
    });
    const caps = Array.from(root.querySelectorAll<HTMLElement>(".oo-cap"));
    const ticks = Array.from(root.querySelectorAll<HTMLElement>(".oo-tick"));
    const wide = window.matchMedia("(min-width: 1024px)");

    // Where each step ends, as a share of the pinned scroll.
    const total = WEIGHTS.reduce((a, b) => a + b, 0);
    let sum = 0;
    const edges = WEIGHTS.map((w) => (sum += w) / total);

    let step = -1;
    let auto = false;
    let inView = false;
    let timer = 0;
    let frame = 0;

    /** Camera, gold line and focus for the current step, from the windows' real positions. */
    const layout = () => {
      const s = Math.max(step, 1) - 1;
      const focus = (wide.matches ? FOCUS_WIDE : FOCUS_NARROW)[s];
      const first = objs.get(focus[0]);
      const last = objs.get(focus[focus.length - 1]);
      if (!first || !last) return;
      const cam = (first.offsetLeft + last.offsetLeft + last.offsetWidth) / 2;
      root.style.setProperty("--oo-cam", `${Math.round(cam)}px`);

      const head = objs.get((wide.matches ? HEAD_WIDE : HEAD_NARROW)[s]);
      const x = head && step > 1 ? head.offsetLeft : 0;
      root.style.setProperty("--oo-head", `${Math.round(x)}px`);
      root.style.setProperty("--oo-line", (x / Math.max(board.offsetWidth, 1)).toFixed(4));

      objs.forEach((el, key) => el.classList.toggle("is-focus", focus.includes(key)));
    };

    const apply = (next: number) => {
      if (next === step) return;
      step = next;
      root.dataset.step = String(next);
      for (let i = 1; i <= STEPS; i++) root.classList.toggle(`oo-r${i}`, next >= i);
      caps.forEach((el, i) => el.classList.toggle("is-on", i === next - 1));
      ticks.forEach((el, i) => {
        el.classList.toggle("is-on", i === next - 1);
        el.classList.toggle("is-done", i < next - 1);
      });
      layout();
    };

    /** Scroll mode: the step under the current scroll position. */
    const measure = () => {
      frame = 0;
      if (auto) return;
      const rect = root.getBoundingClientRect();
      // Not yet on stage: everything waits, so the arrival plays as it comes in.
      if (rect.top > window.innerHeight * 0.42) return apply(0);
      const run = Math.max(rect.height - stage.offsetHeight, 1);
      const p = Math.min(Math.max(-rect.top / run, 0), 1);
      let s = 1;
      while (s < STEPS && p >= edges[s - 1]) s++;
      apply(s);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    /** Timer mode: one step after another while the stage is on screen, then again. */
    const play = (s: number) => {
      window.clearTimeout(timer);
      if (s > STEPS) {
        apply(0);
        timer = window.setTimeout(() => play(1), 600);
        return;
      }
      apply(s);
      timer = window.setTimeout(() => play(s + 1), AUTO_SECONDS[s - 1] * 1000);
    };

    const setMode = () => {
      const next = window.innerHeight < MIN_PIN_HEIGHT;
      if (next === auto) return;
      auto = next;
      root.classList.toggle("oo-auto", auto);
      window.clearTimeout(timer);
      if (auto) {
        if (inView) play(1);
        else apply(0);
      }
    };

    const onResize = () => {
      setMode();
      layout();
      onScroll();
    };

    const seen = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (!auto) return;
        if (inView) play(1);
        else {
          window.clearTimeout(timer);
          apply(0);
        }
      },
      { threshold: 0.45 },
    );
    seen.observe(stage);

    const sized = new ResizeObserver(onResize);
    sized.observe(stage);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    wide.addEventListener("change", onResize);

    setMode();
    measure();
    layout();
    // Only after the first placement, so the board does not slide in on load.
    const ready = requestAnimationFrame(() => root.classList.add("oo-ready"));

    return () => {
      cancelAnimationFrame(ready);
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      seen.disconnect();
      sized.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      wide.removeEventListener("change", onResize);
    };
  }, []);

  return (
    <div ref={ref} className={className ? `oo oo-r1 ${className}` : "oo oo-r1"} data-step="1">
      {children}
    </div>
  );
}
