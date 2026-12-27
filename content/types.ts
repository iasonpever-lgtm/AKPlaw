// Shared content types for the practice-area data layer.
//
// This keeps every service list as structured, hand-editable data (rather than
// hard-coded JSX) so a non-technical editor — or a future CMS — can amend the
// text without touching layout/render code. Every page that renders a
// SubPage or Pillar pulls exclusively from these shapes.
//
// Bilingual model: each Pillar/SubPage carries its Greek copy in the base
// fields and an optional English mirror in the matching `*En` field (same
// pattern as ServiceItem.nameEn). `localizePillar`/`localizeSubPage` below
// flatten that into a single-language view so page templates never branch
// on locale themselves — they just render whichever object they're handed.
// (Mediation keeps its own separate model in content/mediation.ts because it
// needs a distinct, non-advocacy voice rather than tagged service lists.)

export type Locale = "el" | "en";

export type ServiceType = "advisory" | "litigation" | "out-of-court" | "mixed";

export type ServiceItem = {
  /** Greek service name. */
  name: string;
  /** English mirror. */
  nameEn?: string;
  type: ServiceType;
};

export type RelatedLink = { label: string; href: string };

export type SubPage = {
  slug: string;
  slugEn?: string;
  /** Nav / card label. */
  title: string;
  titleEn?: string;
  /** <title> tag override; falls back to `${title} | AKP` when omitted. */
  seoTitle?: string;
  seoTitleEn?: string;
  metaDescription: string;
  metaDescriptionEn?: string;
  /** One-line description used on the pillar landing page's card grid. */
  cardBlurb: string;
  cardBlurbEn?: string;
  /** Card image path (e.g. "/images/practice/divorce-separation.jpg"). Same photo for both locales. */
  image?: string;
  /** Plain-language orienting paragraph(s) — who this page is for. */
  intro: string[];
  introEn?: string[];
  services: ServiceItem[];
  /** Optional "what to expect" process note shown after the service groups. */
  processNote?: string[];
  processNoteEn?: string[];
  /** Optional "what to bring to a first meeting" list. */
  firstMeeting?: string[];
  firstMeetingEn?: string[];
  /** Related sub-pages, possibly in another pillar, e.g. cross-linking Real Estate <-> Property Disputes. */
  relatedLinks?: RelatedLink[];
  relatedLinksEn?: RelatedLink[];
};

export type Pillar = {
  slug: string;
  slugEn?: string;
  title: string;
  titleEn?: string;
  seoTitle?: string;
  seoTitleEn?: string;
  metaDescription: string;
  metaDescriptionEn?: string;
  /** Short line shown under the pillar name in cards/nav. */
  tagline: string;
  taglineEn?: string;
  intro: string[];
  introEn?: string[];
  subPages: SubPage[];
};

/** Flattens a bilingual SubPage into a single-language view for rendering. */
export function localizeSubPage(sub: SubPage, locale: Locale): SubPage {
  if (locale === "el") return sub;
  return {
    ...sub,
    slug: sub.slugEn ?? sub.slug,
    title: sub.titleEn ?? sub.title,
    seoTitle: sub.seoTitleEn ?? sub.seoTitle,
    metaDescription: sub.metaDescriptionEn ?? sub.metaDescription,
    cardBlurb: sub.cardBlurbEn ?? sub.cardBlurb,
    intro: sub.introEn ?? sub.intro,
    processNote: sub.processNoteEn ?? sub.processNote,
    firstMeeting: sub.firstMeetingEn ?? sub.firstMeeting,
    relatedLinks: sub.relatedLinksEn ?? sub.relatedLinks,
  };
}

/** Flattens a bilingual Pillar (and all its sub-pages) into a single-language view. */
export function localizePillar(pillar: Pillar, locale: Locale): Pillar {
  if (locale === "el") return pillar;
  return {
    ...pillar,
    slug: pillar.slugEn ?? pillar.slug,
    title: pillar.titleEn ?? pillar.title,
    seoTitle: pillar.seoTitleEn ?? pillar.seoTitle,
    metaDescription: pillar.metaDescriptionEn ?? pillar.metaDescription,
    tagline: pillar.taglineEn ?? pillar.tagline,
    intro: pillar.introEn ?? pillar.intro,
    subPages: pillar.subPages.map((s) => localizeSubPage(s, locale)),
  };
}

export const SERVICE_TYPE_LABEL: Record<ServiceType, string> = {
  advisory: "Συμβουλευτικά / Σύνταξη",
  litigation: "Δικαστική οδός",
  "out-of-court": "Εξωδικαστικά",
  mixed: "Μικτή διαδικασία",
};

export const SERVICE_TYPE_LABEL_EN: Record<ServiceType, string> = {
  advisory: "Advisory / Drafting",
  litigation: "Litigation",
  "out-of-court": "Out-of-court",
  mixed: "Mixed process",
};
