import type { CSSProperties } from "react";
import InView from "@/components/system/InView";
import { processStepsByLocale } from "@/content/process";
import type { Locale } from "@/i18n";

/**
 * How each step is drawn on the line, in the order of content/process:
 * `grow` is its share of the line on wide screens, `width` the length of
 * its bar on phones (per cent), `colour` its bar. The project is the long
 * one; support fades out because it does not end.
 */
const SHAPE: { grow: number; width: number; colour: string }[] = [
  { grow: 0.3, width: 10, colour: "rgba(245, 240, 232, 0.4)" },
  { grow: 1, width: 18, colour: "rgba(245, 240, 232, 0.62)" },
  { grow: 3.5, width: 46, colour: "linear-gradient(to right, #8f7430, #c9a84c)" },
  { grow: 7, width: 100, colour: "linear-gradient(to right, #c9a84c, #e6cf85)" },
  { grow: 2.2, width: 62, colour: "linear-gradient(to right, rgba(230, 207, 133, 0.9), rgba(230, 207, 133, 0))" },
];

/**
 * The whole project on one line, under the /process hero: five steps, each
 * as long as it roughly takes, with its name and duration. One row per step
 * on phones. The bars draw in order when the line comes into view.
 */
export default function ProcessLine({ locale = "en" }: { locale?: Locale }) {
  const steps = processStepsByLocale[locale];
  return (
    <InView amount={0.4}>
      <ol className="pt">
        {steps.map((step, i) => {
          const shape = SHAPE[i] ?? SHAPE[SHAPE.length - 1];
          return (
            <li key={step.number} className="pt-seg" style={{ "--g": shape.grow } as CSSProperties}>
              <div className="pt-top">
                <span className="pt-n">{step.number}</span>
                <i
                  aria-hidden="true"
                  className="pt-bar"
                  style={{ "--w": shape.width, "--c": shape.colour, "--d": 0.2 + i * 0.28 } as CSSProperties}
                />
              </div>
              <p className="pt-t">{step.title}</p>
              <p className="pt-d">{step.duration}</p>
            </li>
          );
        })}
      </ol>
    </InView>
  );
}
