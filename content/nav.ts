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

// Authoritative top-level taxonomy (client review round, 2026-09). Nine items:
// Home, six practice groups (Golden Visa is its own standalone group, not
// nested under Real Estate), About Me, Contact. The locale switch renders as
// the last nav item (see Header.tsx), not as a separate control.
//
// "&" convention — HEADER NAV ONLY: every "και" / "and" inside these
// top-level labels and their dropdown children is written as "&". This is
// scoped to the nav; prose everywhere else on the site keeps "και" / "and".
//
// Dropdown parents are a real link (to the group's own overview page) plus a
// separate caret toggle — there is no duplicate "Overview" link inside the
// dropdown panel.

export const mainNav: NavItem[] = [
  { label: "Αρχική", href: "/" },
  {
    label: "Οικογενειακό & Κληρονομικό Δίκαιο",
    short: "Οικογενειακό & Κληρονομικό",
    href: "/oikogeneiako-klironomiko-dikaio",
    children: [
      { label: "Διαζύγιο & διάσταση", href: "/oikogeneiako-klironomiko-dikaio/diazygio-diastasi" },
      { label: "Διατροφή", href: "/oikogeneiako-klironomiko-dikaio/diatrofi" },
      { label: "Επιμέλεια & επικοινωνία τέκνων", href: "/oikogeneiako-klironomiko-dikaio/epimeleia-epikoinonia-teknon" },
      { label: "Περιουσιακές σχέσεις συζύγων", href: "/oikogeneiako-klironomiko-dikaio/periousiakes-sxeseis-syzygon" },
      { label: "Κληρονομικές υποθέσεις", href: "/oikogeneiako-klironomiko-dikaio/klironomikes-ypotheseis" },
      { label: "Διαθήκες & αποδοχή κληρονομίας", href: "/oikogeneiako-klironomiko-dikaio/diathikes-apodoxi-klironomias" },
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
    label: "Golden Visa",
    href: "/golden-visa",
    children: [
      { label: "Προϋποθέσεις & επενδυτικές επιλογές", href: "/golden-visa/proipotheseis-ependytikes-epiloges" },
      { label: "Αγορά & νομικός έλεγχος ακινήτου", href: "/golden-visa/agora-nomikos-elegxos-akinitou" },
      { label: "Υποβολή αίτησης & έκδοση άδειας", href: "/golden-visa/ypovoli-aitisis-ekdosi-adeias" },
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
    label: "Δίκαιο Αλλοδαπών",
    short: "Αλλοδαπών",
    href: "/dikaio-allodapon",
    children: [
      { label: "Έκδοση & ανανέωση αδειών διαμονής", href: "/dikaio-allodapon/ekdosi-ananeosi-adeion-diamonis" },
      { label: "Απόκτηση ελληνικής ιθαγένειας", href: "/dikaio-allodapon/apoktisi-ellinikis-ithageneias" },
      { label: "Οικογενειακή επανένωση", href: "/dikaio-allodapon/oikogeneiaki-epanenosi" },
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
  { label: "Σχετικά με εμένα", short: "Σχετικά", href: "/sxetika" },
  { label: "Επικοινωνία", href: "/epikoinonia" },
];

export const footerNav: NavChild[] = [
  { label: "Νομικά Νέα", href: "/nomika-nea" },
  { label: "Πολιτική Απορρήτου", href: "/apporrito" },
];

export const mainNavEn: NavItem[] = [
  { label: "Home", href: "/en" },
  {
    label: "Family & Inheritance Law",
    short: "Family & Inheritance",
    href: "/en/family-inheritance-law",
    children: [
      { label: "Divorce & Separation", href: "/en/family-inheritance-law/divorce-separation" },
      { label: "Maintenance", href: "/en/family-inheritance-law/maintenance" },
      { label: "Child Custody & Contact", href: "/en/family-inheritance-law/child-custody-contact" },
      { label: "Marital Property Relations", href: "/en/family-inheritance-law/marital-property-relations" },
      { label: "Inheritance Matters", href: "/en/family-inheritance-law/inheritance-matters" },
      { label: "Wills & Acceptance of Inheritance", href: "/en/family-inheritance-law/wills-acceptance-inheritance" },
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
    label: "Golden Visa",
    href: "/en/golden-visa",
    children: [
      { label: "Requirements & Investment Options", href: "/en/golden-visa/requirements-investment-options" },
      { label: "Property Purchase & Legal Due Diligence", href: "/en/golden-visa/property-purchase-legal-due-diligence" },
      { label: "Application Submission & Permit Issuance", href: "/en/golden-visa/application-submission-permit-issuance" },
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
    label: "Immigration Law",
    short: "Immigration",
    href: "/en/immigration-law",
    children: [
      { label: "Issuance & Renewal of Residence Permits", href: "/en/immigration-law/issuance-renewal-residence-permits" },
      { label: "Acquisition of Greek Citizenship", href: "/en/immigration-law/acquisition-greek-citizenship" },
      { label: "Family Reunification", href: "/en/immigration-law/family-reunification" },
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
  { label: "About Me", short: "About", href: "/en/about" },
  { label: "Contact", href: "/en/contact" },
];

export const footerNavEn: NavChild[] = [
  { label: "Legal Insights", href: "/en/insights" },
  { label: "Privacy Policy", href: "/en/privacy" },
];
