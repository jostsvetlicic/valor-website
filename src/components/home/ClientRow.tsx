import { FEATURES } from "@/config/features";
import { verifiedBrands } from "@/content/brands";
import { clsx } from "@/lib/clsx";
import type { Dict, Locale } from "@/i18n";

const ui: Dict<{ label: string; aria: string }> = {
  en: { label: "Trusted by", aria: "Clients" },
  sl: { label: "Zaupajo nam", aria: "Stranke" },
};

/**
 * The clients, as a wall under the hero: a ruled label, then every name in
 * its own cell, large enough to read in passing. A name is set as a wordmark
 * until a logo file exists (set `logoSrc` in content/brands.ts and the name
 * is replaced by the logo, shown in one colour). Renders nothing until
 * FEATURES.brandLogos is on and content/brands.ts has verified entries.
 */
/** Whether the row has anything to show (the hero leaves out its slot otherwise). */
export const hasClientRow = FEATURES.brandLogos && verifiedBrands.length > 0;

export default function ClientRow({ locale = "en", className }: { locale?: Locale; className?: string }) {
  if (!hasClientRow) return null;
  const t = ui[locale];
  return (
    <section aria-label={t.aria} className={className}>
      <p className="flex items-center gap-5">
        <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-transparent to-cream/15" />
        <span className="label-quiet shrink-0">{t.label}</span>
        <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-l from-transparent to-cream/15" />
      </p>

      {/* Only the inner lines of the grid show: the outer ones are clipped. */}
      <div className="mt-5 overflow-hidden md:mt-6">
        <ul className="-ml-px -mt-px grid grid-cols-2 md:grid-cols-4">
          {verifiedBrands.map((b) => {
            const mark = b.logoSrc ? (
              // eslint-disable-next-line @next/next/no-img-element -- logo aspect ratios are arbitrary
              <img
                src={b.logoSrc}
                alt={b.name}
                className={clsx("max-h-8 w-auto max-w-[10rem] object-contain md:max-h-9", !b.keepColors && "opacity-85 brightness-0 invert")}
              />
            ) : (
              <span className="text-balance font-display text-[1.0625rem] font-semibold leading-tight tracking-tight text-cream/85 transition-colors duration-300 group-hover:text-gold md:text-[1.375rem]">
                {b.name}
              </span>
            );
            return (
              <li
                key={b.name}
                className="group flex min-h-[4.25rem] items-center justify-center border-l border-t border-cream/10 px-3 py-4 text-center md:min-h-[5.25rem] md:px-5"
              >
                {b.url ? (
                  <a href={b.url} target="_blank" rel="noopener noreferrer" title={b.name}>
                    {mark}
                  </a>
                ) : (
                  mark
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
