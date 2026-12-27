// Full-bleed "visit us" band for the bottom of the Επικοινωνία/Contact page
// (2026-12-26 request, inspired by a peer firm's own office-location
// section) — address + phone + email on an accent-coloured panel, next to
// a real embedded Google map. Deliberately uses the site's existing
// `bg-accent` solid-colour band (same token CTASection.tsx uses), not a
// dark navy panel like the peer's: the site moved to a light-only palette
// on 2026-12-25 at the client's own request, so no new dark section is
// introduced here.
//
// The map embed and the "Open in Google Maps" link both use the Google
// Maps query-string form (`maps?q=...&output=embed` / `maps/search/?api=1`),
// which needs no API key — unlike the Maps Embed API's `maps/embed/v1/place`
// endpoint. The query is kept in Latin transliteration regardless of page
// locale so it geocodes reliably either way.

type Locale = "el" | "en";

const COPY = {
  el: {
    eyebrow: "Επικοινωνία",
    title: "Το γραφείο μας",
    addressLines: ["Αεροπόρων, Παλαιό Φάληρο", "Αθήνα, Ελλάδα"],
    mapsCta: "Άνοιγμα στο Google Maps",
    mapTitle: "Χάρτης τοποθεσίας γραφείου",
  },
  en: {
    eyebrow: "Contact",
    title: "Our office",
    addressLines: ["Aeroporon, Palaio Faliro", "Athens, Greece"],
    mapsCta: "Open in Google Maps",
    mapTitle: "Map of the office location",
  },
} as const;

const MAP_QUERY = "Aeroporon, Palaio Faliro, Athens, Greece";
const EMAIL = "info@akplegaloffice.com";
const PHONE_DISPLAY = "+30 694 933 0770";
const PHONE_HREF = "+306949330770";

export default function OfficeLocation({ locale = "el" }: { locale?: Locale }) {
  const t = COPY[locale];
  const embedSrc = `https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&output=embed`;
  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_QUERY)}`;

  return (
    <section className="bg-accent">
      <div className="mx-auto grid max-w-content lg:grid-cols-2 lg:items-stretch">
        <div className="flex flex-col justify-center px-4 py-14 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
          <p className="text-xs font-bold uppercase tracking-wide text-surface/80">{t.eyebrow}</p>
          <h2 className="mt-2 text-2xl font-extrabold text-surface sm:text-3xl">{t.title}</h2>
          <address className="mt-6 space-y-0.5 text-base not-italic text-surface">
            <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="hover:underline">
              {t.addressLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </a>
          </address>
          <div className="mt-4 space-y-1 text-sm text-surface/90">
            <a href={`tel:${PHONE_HREF}`} className="block w-fit hover:underline">
              {PHONE_DISPLAY}
            </a>
            <a href={`mailto:${EMAIL}`} className="block w-fit hover:underline">
              {EMAIL}
            </a>
          </div>
          <a
            href={mapsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex w-fit items-center gap-2 rounded-full bg-surface px-5 py-2.5 text-sm font-semibold text-ink hover:opacity-90"
          >
            {t.mapsCta} ↗
          </a>
        </div>
        <div className="min-h-[320px] lg:min-h-0">
          <iframe
            src={embedSrc}
            title={t.mapTitle}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full min-h-[320px] w-full"
            style={{ border: 0, display: "block" }}
          />
        </div>
      </div>
    </section>
  );
}
