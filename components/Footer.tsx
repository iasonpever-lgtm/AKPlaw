import Link from "next/link";

type FooterProps = {
  locale?: "el" | "en";
  privacyHref?: string;
  homeHref?: string;
  insightsHref?: string;
};

// Three columns: Address + Contact + Social Media. The bar-registration
// column was removed per the 2026-09 review round — the lawyer flagged
// listing a registration number against Greek Lawyers' Code Art. 40
// advertising restrictions, so it is dropped, not relocated.
const COPY = {
  el: {
    addressTitle: "Διεύθυνση",
    address: ["Αεροπόρων, Παλαιό Φάληρο", "Αθήνα, Ελλάδα"],
    contactTitle: "Επικοινωνία",
    email: "info@akplegaloffice.com",
    phone: "+30 694 933 0770",
    hours: "[Ώρες επικοινωνίας: Δευτέρα–Παρασκευή, 09:00–17:00]",
    socialTitle: "Social Media",
    privacy: "Πολιτική Απορρήτου & GDPR",
    disclaimerTitle: "Ενημέρωση",
    disclaimer:
      "Το περιεχόμενο αυτού του ιστότοπου παρέχεται για γενική ενημέρωση και δεν αποτελεί νομική συμβουλή για συγκεκριμένη υπόθεση. Για την αξιολόγηση της δικής σας περίπτωσης απαιτείται εξατομικευμένη νομική συμβουλευτική.",
    rights: (year: number) => `© ${year} — Με επιφύλαξη παντός δικαιώματος.`,
  },
  en: {
    addressTitle: "Address",
    address: ["Aeroporon, Palaio Faliro", "Athens, Greece"],
    contactTitle: "Contact",
    email: "info@akplegaloffice.com",
    phone: "+30 694 933 0770",
    hours: "[Contact hours: Monday–Friday, 09:00–17:00]",
    socialTitle: "Social Media",
    privacy: "Privacy Policy & GDPR",
    disclaimerTitle: "Disclaimer",
    disclaimer:
      "The content of this website is provided for general information only and does not constitute legal advice for any specific matter. Evaluating your particular situation requires individualised legal consultation.",
    rights: (year: number) => `© ${year} — All rights reserved.`,
  },
} as const;

// Simple icon glyphs (not the platforms' official logo artwork), coloured
// to match each platform's familiar brand palette so they read at a glance
// in the footer (2026-12-26 request) — not literal logo files, just
// recognisably-coloured pictograms in the same plain-icon house style as
// components/HeroQuickLink.tsx.
function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5">
      <defs>
        <linearGradient id="ig-gradient" x1="1" y1="23" x2="23" y2="1" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEDA77" />
          <stop offset="30%" stopColor="#F58529" />
          <stop offset="55%" stopColor="#DD2A7B" />
          <stop offset="78%" stopColor="#8134AF" />
          <stop offset="100%" stopColor="#515BD4" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="20" height="20" rx="6" fill="url(#ig-gradient)" />
      <circle cx="12" cy="12" r="4.6" fill="none" stroke="white" strokeWidth="1.7" />
      <circle cx="17.1" cy="6.9" r="1.15" fill="white" />
    </svg>
  );
}

function TikTokIcon() {
  // The real mark layers a cyan silhouette and a red/pink silhouette
  // slightly offset behind a black note-and-swoosh shape — approximated
  // here with three copies of the same simplified path.
  const notePath =
    "M14.7 3c.3 2.5 2.1 4.3 4.6 4.6v2.8c-1.7-.1-3.2-.6-4.6-1.6v6.3a4.7 4.7 0 1 1-4.1-4.66v2.85a2.05 2.05 0 1 0 1.3 1.9V3h2.8z";
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5">
      <path d={notePath} fill="#25F4EE" transform="translate(-0.7, 0.5)" />
      <path d={notePath} fill="#FE2C55" transform="translate(0.7, -0.5)" />
      <path d={notePath} fill="#1A1A1A" />
    </svg>
  );
}

// Not yet connected — the user will supply real profile links in a later
// step (2026-12-26). Each href is a placeholder "#" until then; the
// `placeholder-flag` dashed-underline marker flags that visually, same as
// the still-unconfirmed opening hours above.
const SOCIAL_LINKS = [
  { name: "Instagram", href: "#", icon: <InstagramIcon /> },
  { name: "TikTok", href: "#", icon: <TikTokIcon /> },
] as const;

export default function Footer({ locale = "el", privacyHref = "/apporrito", homeHref = "/", insightsHref = "/nomika-nea" }: FooterProps) {
  const t = COPY[locale];
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-accent-soft/60 bg-bg-alt">
      <div className="mx-auto max-w-content px-4 py-10 sm:px-6 lg:px-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wide text-ink-soft">{t.addressTitle}</h2>
            <address className="mt-2 not-italic text-sm text-ink">
              {t.address.map((line) => (
                <span key={line} className="block w-fit">
                  {line}
                </span>
              ))}
            </address>
          </div>
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wide text-ink-soft">{t.contactTitle}</h2>
            <div className="mt-2 space-y-1 text-sm text-ink">
              <a href={`mailto:${t.email}`} className="block text-accent hover:underline">
                {t.email}
              </a>
              <a href={`tel:${t.phone.replace(/\s/g, "")}`} className="block w-fit text-accent hover:underline">
                {t.phone}
              </a>
              <span className="placeholder-flag block w-fit">{t.hours}</span>
            </div>
          </div>
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wide text-ink-soft">{t.socialTitle}</h2>
            <div className="mt-2 flex gap-5">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  aria-label={s.name}
                  className="placeholder-flag flex flex-col items-center gap-1.5 pb-0.5 text-xs text-ink-soft hover:text-accent"
                >
                  {s.icon}
                  {s.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-card border border-accent-soft/60 bg-surface p-4 text-sm text-ink-soft">
          <p className="font-semibold text-ink">{t.disclaimerTitle}</p>
          <p className="mt-1">{t.disclaimer}</p>
        </div>

        {/*
          Fraud/impersonation warning banner — intentionally not rendered at
          launch. Worth adding once the site has enough traffic to be a
          plausible impersonation target. See AKP_Website_ClaudeCode_Prompt.md
          §Home for the rationale.

          <FraudWarningBanner locale={locale} />
        */}

        <div className="mt-6 flex flex-col items-start justify-between gap-3 border-t border-accent-soft/40 pt-6 text-xs text-ink-soft sm:flex-row sm:items-center">
          <p>{t.rights(year)}</p>
          <nav aria-label={locale === "en" ? "Legal" : "Νομικά"} className="flex gap-4">
            <Link href={homeHref} className="hover:text-accent hover:underline">
              {locale === "en" ? "Home" : "Αρχική"}
            </Link>
            {locale === "el" && (
              <Link href={insightsHref} className="hover:text-accent hover:underline">
                Νομικά Νέα
              </Link>
            )}
            <Link href={privacyHref} className="hover:text-accent hover:underline">
              {t.privacy}
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
