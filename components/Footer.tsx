import Link from "next/link";

type FooterProps = {
  locale?: "el" | "en";
  privacyHref?: string;
  homeHref?: string;
  insightsHref?: string;
};

// Two columns: Address + Contact. The bar-registration column was removed
// per the 2026-09 review round — the lawyer flagged listing a registration
// number against Greek Lawyers' Code Art. 40 advertising restrictions, so it
// is dropped, not relocated.
const COPY = {
  el: {
    addressTitle: "Διεύθυνση",
    address: ["[Οδός & Αριθμός], [Τ.Κ.] Αθήνα", "Ελλάδα"],
    contactTitle: "Επικοινωνία",
    email: "info@akplaw.gr",
    phone: "+30 21X XXX XXXX",
    hours: "[Ώρες επικοινωνίας: Δευτέρα–Παρασκευή, 09:00–17:00]",
    privacy: "Πολιτική Απορρήτου & GDPR",
    disclaimerTitle: "Ενημέρωση",
    disclaimer:
      "Το περιεχόμενο αυτού του ιστότοπου παρέχεται για γενική ενημέρωση και δεν αποτελεί νομική συμβουλή για συγκεκριμένη υπόθεση. Για την αξιολόγηση της δικής σας περίπτωσης απαιτείται εξατομικευμένη νομική συμβουλευτική.",
    rights: (year: number) => `© ${year} — Με επιφύλαξη παντός δικαιώματος.`,
  },
  en: {
    addressTitle: "Address",
    address: ["[Street & Number], [Postal Code] Athens", "Greece"],
    contactTitle: "Contact",
    email: "info@akplaw.gr",
    phone: "+30 21X XXX XXXX",
    hours: "[Contact hours: Monday–Friday, 09:00–17:00]",
    privacy: "Privacy Policy & GDPR",
    disclaimerTitle: "Disclaimer",
    disclaimer:
      "The content of this website is provided for general information only and does not constitute legal advice for any specific matter. Evaluating your particular situation requires individualised legal consultation.",
    rights: (year: number) => `© ${year} — All rights reserved.`,
  },
} as const;

export default function Footer({ locale = "el", privacyHref = "/apporrito", homeHref = "/", insightsHref = "/nomika-nea" }: FooterProps) {
  const t = COPY[locale];
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-accent-soft/60 bg-bg-alt">
      <div className="mx-auto max-w-content px-4 py-10 sm:px-6 lg:px-10">
        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wide text-ink-soft">{t.addressTitle}</h2>
            <address className="mt-2 not-italic text-sm text-ink">
              {t.address.map((line) => (
                <span key={line} className="placeholder-flag block w-fit">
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
              <a href={`tel:${t.phone.replace(/\s/g, "")}`} className="placeholder-flag block w-fit text-accent hover:underline">
                {t.phone}
              </a>
              <span className="placeholder-flag block w-fit">{t.hours}</span>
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
