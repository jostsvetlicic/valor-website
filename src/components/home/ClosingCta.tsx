import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import BookingSteps from "@/components/BookingSteps";
import StarBookButton from "@/components/StarBookButton";
import type { Dict, Locale } from "@/i18n";

const ui: Dict<{
  title: string;
  sub: string;
  cta: string;
  note: string;
}> = {
  en: {
    title: "Start with one process.",
    sub: "Book a free 20-minute discovery call, in English or Slovenian. We find where the manual work is and what it costs.",
    cta: "Choose a time",
    note: "Opens our booking calendar in a new tab.",
  },
  sl: {
    title: "Začnite z enim procesom.",
    sub: "Rezervirajte brezplačen 20-minutni uvodni klic, v slovenščini ali angleščini. Poiščemo, kje je ročno delo in koliko vas stane.",
    cta: "Izberite termin",
    note: "Koledar za rezervacije se odpre v novem zavihku.",
  },
};

/**
 * The homepage's closing chapter (#book), on one plain card: the invitation
 * and the booking button side by side, then the five steps that follow a
 * booking (so the visitor knows the risk is small: a free call, a one-week
 * test, then a pilot on one process). The Notion booking page cannot be
 * embedded, so the button opens it in a new tab.
 */
export default function ClosingCta({ locale = "en" }: { locale?: Locale }) {
  const t = ui[locale];
  return (
    <section id="book" className="py-16 md:py-24">
      <Container>
        <Reveal>
          <div className="rounded-[2rem] border border-cream/[0.1] bg-charcoal px-6 py-12 md:px-12 md:py-14">
            <div className="grid items-end gap-x-12 gap-y-8 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <h2 className="font-display t-statement text-cream">{t.title}</h2>
                <p className="mt-4 max-w-xl text-lg leading-relaxed text-cream/80">{t.sub}</p>
              </div>
              <div className="lg:text-right">
                <StarBookButton label={t.cta} align="start" className="lg:justify-end" />
                <p className="mt-3 text-xs text-cream/60">{t.note}</p>
              </div>
            </div>

            {/* What happens after you book: the five steps, joined by a line */}
            <BookingSteps locale={locale} className="mt-12 border-t border-cream/[0.1] pt-10" />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
