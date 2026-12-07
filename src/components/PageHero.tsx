import { Container } from "./Container";
import Sparkle from "./Sparkle";
import Breadcrumbs from "./Breadcrumbs";
import HeroParticles from "./home/HeroParticles";
import type { Locale } from "@/i18n";
import type { Crumb } from "@/lib/seo";

/**
 * Shared hero for interior pages. It opens the same way as the homepage: the
 * drifting gold dot field, gold light from above, and the text entering in
 * steps. Pages can add an `aside` (a card about that page: the founder on
 * About, who you will talk to on Contact), shown on the right on desktop and
 * under the text on phones. `split` sets the intro next to the heading
 * instead of under it, and `children` are shown under both, across the full
 * width (the industry cards on /industries).
 */
export default function PageHero({
  eyebrow,
  title,
  intro,
  crumbs,
  aside,
  split,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  /** Breadcrumb trail after "Home"; the last item is this page. */
  crumbs?: { locale: Locale; items: Crumb[] };
  aside?: React.ReactNode;
  /** Heading on the left, intro on the right (wide screens). */
  split?: boolean;
  /** Shown under the text, across the full width. */
  children?: React.ReactNode;
}) {
  const heading = (
    <h1
      className={`enter-settle-nav font-display t-page text-cream text-balance ${split ? "lg:col-span-7" : "mt-6 max-w-4xl"}`}
      style={{ "--enter-delay": "60ms" } as React.CSSProperties}
    >
      {title}
    </h1>
  );
  const lead = intro && (
    <p
      className={`enter-settle-nav text-lg leading-relaxed text-grey md:text-xl ${split ? "lg:col-span-5 lg:pb-1.5" : "mt-7 max-w-2xl"}`}
      style={{ "--enter-delay": "120ms" } as React.CSSProperties}
    >
      {intro}
    </p>
  );
  return (
    <section className={`surface-warm relative isolate overflow-hidden pt-36 md:pt-44 ${children ? "pb-8 md:pb-12" : "pb-16 md:pb-24"}`}>
      <HeroParticles />
      <div className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[34rem] w-[60rem] max-w-[160vw] -translate-x-1/2 bg-radial-gold opacity-80" />
      {/* Soft fade at the bottom so the dot field melts into the next section. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-b from-transparent to-[color:var(--color-obsidian)] opacity-60" />
      <Container className="relative">
        <div className={aside ? "grid items-center gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16" : undefined}>
          {/* The heading and intro are the page's Largest Contentful Paint, so
              on the first load they slide in without a fade (see
              .enter-settle-nav); the eyebrow above still fades in. */}
          <div style={{ "--enter-y": "20px", "--enter-duration": "0.8s" } as React.CSSProperties}>
            <div className="enter">
              {crumbs && <Breadcrumbs locale={crumbs.locale} items={crumbs.items} />}
              <div className="flex items-center gap-3">
                <Sparkle className="h-6 w-5" />
                <span className="eyebrow">{eyebrow}</span>
              </div>
            </div>
            {split ? (
              <div className="mt-6 grid gap-7 lg:grid-cols-12 lg:items-end lg:gap-12">
                {heading}
                {lead}
              </div>
            ) : (
              <>
                {heading}
                {lead}
              </>
            )}
          </div>
          {aside && (
            <div
              className="enter-settle-nav"
              style={{ "--enter-y": "28px", "--enter-duration": "0.9s", "--enter-delay": "250ms" } as React.CSSProperties}
            >
              {aside}
            </div>
          )}
        </div>
        {children && <div className="mt-12 md:mt-16">{children}</div>}
      </Container>
    </section>
  );
}
