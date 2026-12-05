import { FEATURES } from "@/config/features";
import { verifiedBrands } from "@/content/brands";
import { clsx } from "@/lib/clsx";
import type { Dict, Locale } from "@/i18n";

const ui: Dict<{ label: string; aria: string }> = {
  en: { label: "Trusted by", aria: "Clients" },
  sl: { label: "Zaupajo nam", aria: "Stranke" },
};

/**
 * The clients, as one quiet row under the hero: names set as wordmarks until
 * a logo file exists (set `logoSrc` in content/brands.ts and the name is
 * replaced by the logo, shown in one colour). Renders nothing until
 * FEATURES.brandLogos is on and content/brands.ts has verified entries.
 */
export default function ClientRow({ locale = "en", className }: { locale?: Locale; className?: string }) {
  if (!FEATURES.brandLogos || verifiedBrands.length === 0) return null;
  const t = ui[locale];
  return (
    <section aria-label={t.aria} className={clsx("flex flex-col items-center gap-x-10 gap-y-4 xl:flex-row", className)}>
      <p className="label-quiet shrink-0">{t.label}</p>
      <ul className="flex flex-1 flex-wrap items-center justify-center gap-x-8 gap-y-3 xl:justify-between">
        {verifiedBrands.map((b) => {
          const mark = b.logoSrc ? (
            // eslint-disable-next-line @next/next/no-img-element -- logo aspect ratios are arbitrary
            <img
              src={b.logoSrc}
              alt={b.name}
              className={clsx("max-h-7 w-auto max-w-[9rem] object-contain", !b.keepColors && "opacity-70 brightness-0 invert")}
            />
          ) : (
            <span className="whitespace-nowrap font-display text-[0.95rem] font-semibold text-cream/65 transition-colors duration-300 group-hover:text-cream">
              {b.name}
            </span>
          );
          return (
            <li key={b.name} className="group flex items-center">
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
    </section>
  );
}
