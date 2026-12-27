export type NavChild = { label: string; href: string };
export type NavItem = {
  label: string;
  /** Shorter label for the desktop top-level bar only (mobile menu and
   *  dropdown headings keep the full `label`). Nine practice labels don't
   *  fit a one-line desktop header at a readable size otherwise. */
  short?: string;
  href: string;
  children?: NavChild[];
};

// Authoritative top-level taxonomy (client review round, 2026-09; Golden Visa
// removed from the bar 2026-12-25 at the client's request — the standalone
// /golden-visa and /en/golden-visa pages and their sub-pages still exist and
// are still linked from the homepage practice-card grid, just not from this
// nav). Six items: Home, three practice groups, Mediation, Contact. The
// locale switch renders as the last nav item (see Header.tsx), not as a
// separate control.
//
// "Σχετικά με εμένα" / "About Me" removed as its own nav item (2026-12-26
// request — it added no value as a standalone page). Its content was merged
// into the Επικοινωνία / Contact page, above the contact form. /sxetika and
// /en/about now just redirect there (see those pages' own files) so old
// links/bookmarks keep working.
//
// "Δίκαιο Αλλοδαπών" / "Immigration Law" folded into "Αστικό" / "Civil Law"
// as dropdown children (2026-12-26 request) — no longer a top-level item.
// The /dikaio-allodapon and /en/immigration-law pages and their URLs are
// unchanged, only the nav grouping moved; same for Golden Visa above.
//
// "&" convention — HEADER NAV ONLY: every "και" / "and" inside these
// top-level labels and their dropdown children is written as "&". This is
// scoped to the nav; prose everywhere else on the site keeps "και" / "and".
//
// EL/EN consistency — standing rule (2026-12-26): whenever a top-level label
// (full or short) is renamed in one language, rename its counterpart in the
// other language to match in meaning, not just translate literally. E.g. the
// Greek short label "Αστικό" became the English short label "Civil" (full:
// "Civil Law"), replacing the old literal pairing with "Family & Inheritance
// Law". Keep EL/EN labels in semantic lockstep for every future rename.
//
// FOLLOW-UP (2026-12-27): the full Greek label here still read "Οικογενειακό
// & Κληρονομικό Δίκαιο" after the rename above — only the short label and the
// English full label had been updated, so clicking "Αστικό" opened a page
// headed "Family & Inheritance Law" in English but still "Οικογενειακό &
// Κληρονομικό Δίκαιο" in Greek (caught by the client). Fixed: the Greek full
// label here, and the pillar's title/titleEn/seoTitle(En)/tagline(En)/intro
// opening line in content/practice-areas/family-inheritance.ts, now all say
// "Αστικό Δίκαιο" / "Civil Law" in both languages. The sub-page slugs/URLs
// and the file name (family-inheritance.ts) were deliberately left as-is.
//
// Dropdown parents are a real link (to the group's own overview page) plus a
// separate caret toggle — there is no duplicate "Overview" link inside the
// dropdown panel.
//
// "Blog" added to the main bar, immediately before Επικοινωνία / Contact
// (2026-12-27 request). It links to the pre-existing "Νομικά Νέα" / "Legal
// Insights" article system (content/insights.ts), which until now was only
// reachable from the footer — the footer links stay as-is for anyone used to
// finding it there. No dropdown children: it's a single index page.

export const mainNav: NavItem[] = [
  { label: "Αρχική", href: "/" },
  {
    label: "Αστικό Δίκαιο",
    short: "Αστικό",
    href: "/oikogeneiako-klironomiko-dikaio",
    children: [
      { label: "Διαζύγιο & διάσταση", href: "/oikogeneiako-klironomiko-dikaio/diazygio-diastasi" },
      { label: "Διατροφή", href: "/oikogeneiako-klironomiko-dikaio/diatrofi" },
      { label: "Επιμέλεια & επικοινωνία τέκνων", href: "/oikogeneiako-klironomiko-dikaio/epimeleia-epikoinonia-teknon" },
      { label: "Περιουσιακές σχέσεις συζύγων", href: "/oikogeneiako-klironomiko-dikaio/periousiakes-sxeseis-syzygon" },
      { label: "Κληρονομικές υποθέσεις", href: "/oikogeneiako-klironomiko-dikaio/klironomikes-ypotheseis" },
      { label: "Διαθήκες & αποδοχή κληρονομίας", href: "/oikogeneiako-klironomiko-dikaio/diathikes-apodoxi-klironomias" },
      { label: "Έκδοση & ανανέωση αδειών διαμονής", href: "/dikaio-allodapon/ekdosi-ananeosi-adeion-diamonis" },
      { label: "Απόκτηση ελληνικής ιθαγένειας", href: "/dikaio-allodapon/apoktisi-ellinikis-ithageneias" },
      { label: "Οικογενειακή επανένωση", href: "/dikaio-allodapon/oikogeneiaki-epanenosi" },
    ],
  },
  {
    label: "Δίκαιο Ακινήτων",
    short: "Ακίνητα",
    href: "/akinita",
    children: [
      { label: "Αγοραπωλησίες & μεταβιβάσεις ακινήτων", href: "/akinita/agorapolisies-metavivaseis-akiniton" },
      { label: "Έλεγχος τίτλων & Κτηματολόγιο", href: "/akinita/elegxos-titlon-ktimatologio" },
      { label: "Μισθώσεις ακινήτων", href: "/akinita/misthoseis-akiniton" },
      { label: "Ιδιοκτησιακές διαφορές & οριζόντια ιδιοκτησία", href: "/akinita/idioktisiakes-diafores-orizontia-idioktisia" },
    ],
  },
  {
    label: "Εταιρικό & Εμπορικό Δίκαιο",
    short: "Εταιρικό & Εμπορικό",
    href: "/etairiko-emporiko-dikaio",
    children: [
      { label: "Σύσταση & λειτουργία εταιρειών", href: "/etairiko-emporiko-dikaio/sistasi-leitourgia-etairion" },
      { label: "Εμπορικές συμβάσεις", href: "/etairiko-emporiko-dikaio/emporikes-symvaseis" },
      { label: "Εταιρικές & εμπορικές διαφορές", href: "/etairiko-emporiko-dikaio/etairikes-emporikes-diafores" },
      { label: "Συμβάσεις εργασίας", href: "/etairiko-emporiko-dikaio/symvaseis-ergasias" },
    ],
  },
  {
    label: "Διαμεσολάβηση",
    href: "/diamesolavisi",
    children: [
      { label: "Η διαδικασία της διαμεσολάβησης", href: "/diamesolavisi/i-diadikasia-diamesolavisis" },
      { label: "Αστικές & Εμπορικές διαφορές", href: "/diamesolavisi/astikes-emporikes-diafores" },
    ],
  },
  { label: "Blog", href: "/nomika-nea" },
  { label: "Επικοινωνία", href: "/epikoinonia" },
];

export const footerNav: NavChild[] = [
  { label: "Νομικά Νέα", href: "/nomika-nea" },
  { label: "Πολιτική Απορρήτου", href: "/apporrito" },
];

export const mainNavEn: NavItem[] = [
  { label: "Home", href: "/en" },
  {
    label: "Civil Law",
    short: "Civil",
    href: "/en/family-inheritance-law",
    children: [
      { label: "Divorce & Separation", href: "/en/family-inheritance-law/divorce-separation" },
      { label: "Maintenance", href: "/en/family-inheritance-law/maintenance" },
      { label: "Child Custody & Contact", href: "/en/family-inheritance-law/child-custody-contact" },
      { label: "Marital Property Relations", href: "/en/family-inheritance-law/marital-property-relations" },
      { label: "Inheritance Matters", href: "/en/family-inheritance-law/inheritance-matters" },
      { label: "Wills & Acceptance of Inheritance", href: "/en/family-inheritance-law/wills-acceptance-inheritance" },
      { label: "Issuance & Renewal of Residence Permits", href: "/en/immigration-law/issuance-renewal-residence-permits" },
      { label: "Acquisition of Greek Citizenship", href: "/en/immigration-law/acquisition-greek-citizenship" },
      { label: "Family Reunification", href: "/en/immigration-law/family-reunification" },
    ],
  },
  {
    label: "Real Estate Law",
    short: "Real Estate",
    href: "/en/real-estate",
    children: [
      { label: "Property Sales & Transfers", href: "/en/real-estate/property-sales-transfers" },
      { label: "Title Searches & Land Registry", href: "/en/real-estate/title-searches-land-registry" },
      { label: "Property Leases", href: "/en/real-estate/property-leases" },
      { label: "Ownership Disputes & Horizontal Property", href: "/en/real-estate/ownership-disputes-horizontal-property" },
    ],
  },
  {
    label: "Corporate & Commercial Law",
    short: "Corporate & Commercial",
    href: "/en/corporate-commercial-law",
    children: [
      { label: "Company Formation & Operation", href: "/en/corporate-commercial-law/company-formation-operation" },
      { label: "Commercial Contracts", href: "/en/corporate-commercial-law/commercial-contracts" },
      { label: "Corporate & Commercial Disputes", href: "/en/corporate-commercial-law/corporate-commercial-disputes" },
      { label: "Employment Contracts", href: "/en/corporate-commercial-law/employment-contracts" },
    ],
  },
  {
    label: "Mediation",
    href: "/en/mediation",
    children: [
      { label: "The Mediation Process", href: "/en/mediation/mediation-process" },
      { label: "Civil & Commercial Disputes", href: "/en/mediation/civil-commercial-disputes" },
    ],
  },
  { label: "Blog", href: "/en/insights" },
  { label: "Contact", href: "/en/contact" },
];

export const footerNavEn: NavChild[] = [
  { label: "Legal Insights", href: "/en/insights" },
  { label: "Privacy Policy", href: "/en/privacy" },
];
