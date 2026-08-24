import { immigrationEl } from "./el";
import { immigrationEn } from "./en";

export { immigrationEl, immigrationEn };

export type ImmigrationLocale = "el" | "en";

export function getImmigrationPillar(locale: ImmigrationLocale) {
  return locale === "en" ? immigrationEn : immigrationEl;
}

// Maps each Greek sub-page slug to its English counterpart (same order as
// each pillar's subPages array), so the language switcher can jump to the
// equivalent page rather than just the section root.
const SUBPAGE_SLUG_MAP: { el: string; en: string }[] = immigrationEl.subPages.map((sub, i) => ({
  el: sub.slug,
  en: immigrationEn.subPages[i].slug,
}));

export function getEquivalentSlug(slug: string, from: ImmigrationLocale, to: ImmigrationLocale): string | undefined {
  const entry = SUBPAGE_SLUG_MAP.find((e) => e[from] === slug);
  return entry?.[to];
}
