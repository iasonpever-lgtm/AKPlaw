"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

// Interactive, non-binding cost estimator for the homepage "Υπολογισμός
// Κόστους" / "Cost Calculator" quick-link card (2026-12-26 request, inspired
// by a peer firm's calculator page but built on AKP's own figures).
//
// Source of the euro figures: AKP_Pricing per Legal_Services_Catalogue.xlsx
// (CRM folder), specifically the "Πίνακας Νομικών Ενεργειών" sheet (statutory
// minimums per the Code of Conduct, Άρθρα 58-66 & Παράρτημα Ι) and the
// "Pricing per Product and Actions" sheet (real-estate conveyancing market
// scale). These are the lawyer's OWN internal ballpark figures, not a legal
// database — every estimate is explicitly framed as indicative/non-binding,
// matching the "not legal advice, verify before quoting" caveat already in
// that workbook's Legend tab. The real-estate estimate is a flat 0.9%–1.5%
// of property value — market practice that differs from the Code's general
// Άρθρο 63 scale — flagged in the note below rather than silently resolved,
// per the workbook's own transparency choice.

type Locale = "el" | "en";

type Estimate = { low: number; high: number };

type ExtraOption = {
  id: string;
  label: Record<Locale, string>;
  addLow: number;
  addHigh: number;
};

type CaseType = {
  id: string;
  label: Record<Locale, string>;
  mode: "amount" | "flat";
  amountLabel?: Record<Locale, string>;
  amountPlaceholder?: string;
  defaultAmount?: number;
  base: (amount: number) => Estimate;
  extras?: ExtraOption[];
  note: Record<Locale, string>;
  source: Record<Locale, string>;
};

function formatMoney(value: number, locale: Locale) {
  return new Intl.NumberFormat(locale === "el" ? "el-GR" : "en-IE", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(Math.round(value / 5) * 5);
}

// Plain thousands-grouped number, no currency symbol — used for the amount
// input itself (e.g. "100.000" in Greek grouping) so it reads the way a
// property value or debt amount normally would.
function formatThousands(value: number, locale: Locale) {
  return new Intl.NumberFormat(locale === "el" ? "el-GR" : "en-IE", {
    maximumFractionDigits: 0,
  }).format(value);
}

// Real-estate conveyancing: flat 0.9%–1.5% of property value (market
// practice, see note above).
function realEstateEstimate(value: number): Estimate {
  const v = Math.max(0, value);
  return { low: v * 0.009, high: v * 0.015 };
}

const CASE_TYPES: CaseType[] = [
  {
    id: "real-estate",
    label: { el: "Αγοραπωλησία Ακινήτου", en: "Property Sale/Purchase" },
    mode: "amount",
    amountLabel: { el: "Αξία ακινήτου", en: "Property value" },
    amountPlaceholder: "π.χ. 150.000",
    defaultAmount: 150000,
    base: realEstateEstimate,
    note: {
      el: "Αφορά νομική υποστήριξη σε αγοραπωλησία ακινήτου (έλεγχος τίτλων, σχέδιο συμβολαίου, παράσταση στην υπογραφή). Ακολουθεί συνήθη πρακτική αγοράς, η οποία διαφέρει από τη γενική κλίμακα του Άρθρου 63 — δεν περιλαμβάνει συμβολαιογραφικά, Κτηματολόγιο/Υποθηκοφυλακείο, μεγαρόσημο ή ΦΜΑ.",
      en: "Covers legal support for a property transfer (title search, draft contract, attendance at signing). Follows common market practice, which differs from the Code's general Article 63 scale — does not include notary fees, Land Registry fees, stamp duty, or transfer tax.",
    },
    source: {
      el: "Ενδεικτική αγοραία κλίμακα αμοιβής δικηγόρου σε μεταβιβάσεις ακινήτων.",
      en: "Indicative market scale for lawyer's fees on property transfers.",
    },
  },
  {
    id: "consensual-divorce",
    label: { el: "Συναινετικό Διαζύγιο", en: "Consensual Divorce" },
    mode: "flat",
    base: () => ({ low: 350, high: 800 }),
    extras: [
      {
        id: "children",
        label: {
          el: "Υπάρχουν ανήλικα τέκνα (χρειάζεται ρύθμιση επιμέλειας, επικοινωνίας & διατροφής)",
          en: "There are minor children (custody, contact & maintenance terms needed)",
        },
        addLow: 150,
        addHigh: 300,
      },
    ],
    note: {
      el: "Ανά σύζυγο/δικηγόρο — κάθε πλευρά χρειάζεται δικό της δικηγόρο. Δεν περιλαμβάνει την αμοιβή συμβολαιογράφου (συνήθως €200–€300, κοινό έξοδο του ζεύγους).",
      en: "Per spouse/lawyer — each side needs its own lawyer. Does not include the notary's fee (typically €200–€300, a shared cost for the couple).",
    },
    source: {
      el: "Ενδεικτική αγοραία αμοιβή (Άρθρο 58, ελεύθερη συμφωνία).",
      en: "Indicative market fee (Article 58, free agreement).",
    },
  },
  {
    id: "maintenance",
    label: { el: "Αίτηση Διατροφής", en: "Maintenance Application" },
    mode: "flat",
    base: () => ({ low: 400, high: 1200 }),
    extras: [
      {
        id: "interim",
        label: {
          el: "Μαζί με αίτημα ασφαλιστικών μέτρων για προσωρινή διατροφή",
          en: "Together with an application for interim maintenance (urgent measures)",
        },
        addLow: 400,
        addHigh: 1000,
      },
    ],
    note: {
      el: "Αφορά αίτηση διατροφής τέκνου ή συζύγου ενώπιον Μονομελούς Πρωτοδικείου.",
      en: "Covers a child or spousal maintenance application before the single-member first-instance court.",
    },
    source: { el: "Παράρτημα Ι Κώδικα Δικηγόρων.", en: "Appendix I of the Code of Lawyers." },
  },
  {
    id: "custody",
    label: { el: "Επιμέλεια & Επικοινωνία Τέκνων", en: "Child Custody & Contact" },
    mode: "flat",
    base: () => ({ low: 500, high: 1500 }),
    note: {
      el: "Αφορά ρύθμιση γονικής μέριμνας, επιμέλειας ή επικοινωνίας με τέκνα — εκούσια ή αμφισβητούμενη διαδικασία.",
      en: "Covers settling parental responsibility, custody or contact with children — voluntary or contested proceedings.",
    },
    source: { el: "Παράρτημα Ι Κώδικα Δικηγόρων.", en: "Appendix I of the Code of Lawyers." },
  },
  {
    id: "inheritance",
    label: { el: "Αποδοχή Κληρονομιάς", en: "Acceptance of Inheritance" },
    mode: "flat",
    base: () => ({ low: 250, high: 600 }),
    extras: [
      {
        id: "certificate",
        label: { el: "Απαιτείται και έκδοση κληρονομητηρίου", en: "A certificate of inheritance is also needed" },
        addLow: 300,
        addHigh: 450,
      },
    ],
    note: {
      el: "Αφορά δήλωση αποδοχής κληρονομιάς από πιστοποιημένο δικηγόρο. Προσοχή στην προθεσμία των 4 μηνών (κάτοικοι εξωτερικού: 1 έτος) για τυχόν αποποίηση.",
      en: "Covers a certified lawyer's declaration of acceptance of inheritance. Note the 4-month deadline (1 year for heirs living abroad) to renounce instead, if relevant.",
    },
    source: { el: "Άρθρο 61Α Κώδικα Δικηγόρων (Ν.5095/2024).", en: "Article 61A of the Code of Lawyers (Law 5095/2024)." },
  },
];

const COPY = {
  el: {
    caseTypeLabel: "Είδος υπόθεσης",
    resetLabel: "Επαναφορά",
    resultTitle: "Ενδεικτικό εύρος αμοιβής",
    resultPlaceholder: "Επιλέξτε υπόθεση για εκτίμηση.",
    legalBasis: "Νομική βάση",
    disclaimerTitle: "Σημαντική σημείωση",
    disclaimer:
      "Το ποσό είναι αμιγώς ενδεικτικό και δεν αποτελεί δεσμευτική προσφορά. Η τελική αμοιβή συμφωνείται εγγράφως μετά από έλεγχο του φακέλου, σύμφωνα με τον Κώδικα Δικηγόρων (Ν.4194/2013), και δεν περιλαμβάνει τυχόν δικαστικά τέλη, παράβολα ή αμοιβές τρίτων (συμβολαιογράφου, δικαστικού επιμελητή κ.ά.) εκτός αν αναφέρεται διαφορετικά.",
    ctaTitle: "Θέλετε ακριβή προσφορά;",
    ctaBody: "Κλείστε ένα σύντομο ραντεβού για να εξετάσουμε την υπόθεσή σας.",
    ctaButton: "Κλείστε Ραντεβού",
  },
  en: {
    caseTypeLabel: "Case type",
    resetLabel: "Reset",
    resultTitle: "Estimated fee range",
    resultPlaceholder: "Select a case type for an estimate.",
    legalBasis: "Legal basis",
    disclaimerTitle: "Important note",
    disclaimer:
      "This figure is purely indicative and is not a binding offer. The final fee is agreed in writing after reviewing the file, in accordance with the Greek Code of Lawyers (Law 4194/2013), and does not include any court fees, stamp duties, or third-party costs (notary, bailiff, etc.) unless stated otherwise.",
    ctaTitle: "Want an exact quote?",
    ctaBody: "Book a short appointment so we can go through your case together.",
    ctaButton: "Book an Appointment",
  },
} as const;

export default function CostCalculator({ locale }: { locale: Locale }) {
  const [caseTypeId, setCaseTypeId] = useState<string>(CASE_TYPES[0].id);
  const caseType = useMemo(() => CASE_TYPES.find((c) => c.id === caseTypeId)!, [caseTypeId]);

  const [amount, setAmount] = useState<number>(caseType.defaultAmount ?? 0);
  const [extraState, setExtraState] = useState<Record<string, boolean>>({});

  const t = COPY[locale];
  const contactHref = locale === "el" ? "/epikoinonia" : "/en/contact";

  function selectCaseType(id: string) {
    const next = CASE_TYPES.find((c) => c.id === id)!;
    setCaseTypeId(id);
    setAmount(next.defaultAmount ?? 0);
    setExtraState({});
  }

  const estimate = useMemo(() => {
    const amt = caseType.mode === "amount" ? amount : 0;
    let { low, high } = caseType.base(amt);
    for (const extra of caseType.extras ?? []) {
      if (extraState[extra.id]) {
        low += extra.addLow;
        high += extra.addHigh;
      }
    }
    return { low, high };
  }, [caseType, amount, extraState]);

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
      <div className="lg:col-span-7">
        <div className="rounded-card border border-accent-soft/60 bg-surface p-6 shadow-sm sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <label className="block flex-1 text-sm font-bold text-ink">
              {t.caseTypeLabel}
              <select
                value={caseTypeId}
                onChange={(e) => selectCaseType(e.target.value)}
                className="mt-2 w-full rounded-lg border border-accent-soft/70 bg-bg-alt px-4 py-3 text-sm font-medium text-ink focus:border-accent focus:outline-none"
              >
                {CASE_TYPES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label[locale]}
                  </option>
                ))}
              </select>
            </label>
            <button
              type="button"
              onClick={() => selectCaseType(caseTypeId)}
              className="mt-7 shrink-0 text-xs font-bold uppercase tracking-wide text-accent hover:underline"
            >
              {t.resetLabel}
            </button>
          </div>

          {caseType.mode === "amount" && (
            <label className="mt-6 block text-sm font-bold text-ink">
              {caseType.amountLabel?.[locale]}
              <div className="mt-2 flex items-center overflow-hidden rounded-lg border border-accent-soft/70 bg-bg-alt focus-within:border-accent">
                <span className="px-4 text-ink-soft">€</span>
                <input
                  type="text"
                  inputMode="numeric"
                  value={amount ? formatThousands(amount, locale) : ""}
                  onChange={(e) => {
                    const digits = e.target.value.replace(/[^0-9]/g, "");
                    setAmount(digits ? parseInt(digits, 10) : 0);
                  }}
                  placeholder={caseType.amountPlaceholder}
                  className="w-full bg-transparent py-3 pr-4 text-sm font-medium text-ink focus:outline-none"
                />
              </div>
            </label>
          )}

          {caseType.extras && caseType.extras.length > 0 && (
            <div className="mt-6 space-y-3">
              {caseType.extras.map((extra) => (
                <label key={extra.id} className="flex cursor-pointer items-start gap-3 text-sm text-ink">
                  <input
                    type="checkbox"
                    checked={Boolean(extraState[extra.id])}
                    onChange={(e) => setExtraState((s) => ({ ...s, [extra.id]: e.target.checked }))}
                    className="mt-0.5 h-4 w-4 shrink-0 rounded border-accent-soft text-accent focus:ring-accent"
                  />
                  <span>{extra.label[locale]}</span>
                </label>
              ))}
            </div>
          )}

          <p className="mt-6 border-t border-accent-soft/40 pt-4 text-xs leading-relaxed text-ink-soft">
            {caseType.note[locale]}
          </p>
        </div>
      </div>

      <div className="lg:col-span-5">
        <div className="sticky top-24 rounded-card border border-accent-soft/60 bg-bg-alt p-6 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-wide text-accent">{t.resultTitle}</p>
          <p className="mt-2 text-3xl font-extrabold text-ink sm:text-4xl">
            {formatMoney(estimate.low, locale)} – {formatMoney(estimate.high, locale)}
          </p>
          <p className="mt-4 text-xs font-bold uppercase tracking-wide text-ink-soft">{t.legalBasis}</p>
          <p className="mt-1 text-sm text-ink-soft">{caseType.source[locale]}</p>

          <div className="mt-6 rounded-lg border border-accent-soft/60 bg-surface p-4">
            <p className="text-xs font-bold uppercase tracking-wide text-accent">{t.disclaimerTitle}</p>
            <p className="mt-2 text-xs leading-relaxed text-ink-soft">{t.disclaimer}</p>
          </div>

          <div className="mt-6 border-t border-accent-soft/40 pt-6">
            <p className="text-sm font-bold text-ink">{t.ctaTitle}</p>
            <p className="mt-1 text-sm text-ink-soft">{t.ctaBody}</p>
            <Link
              href={contactHref}
              className="mt-4 inline-block rounded-full bg-accent px-6 py-3 text-sm font-semibold text-surface hover:opacity-90"
            >
              {t.ctaButton}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
