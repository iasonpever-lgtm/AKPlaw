import type { Pillar } from "../types";
import { familyCivil } from "./family-civil";
import { realEstate } from "./real-estate";
import { corporateCommercial } from "./corporate-commercial";

// The three "standard" pillars rendered by the dynamic [pillar]/[subpage]
// route templates (Greek) and en/[pillar]/[subpage] templates (English).
// Immigration and Mediation are handled by their own hand-written routes
// (bilingual toggle / distinct voice, respectively) but still consult this
// same data shape.
export const pillars: Pillar[] = [familyCivil, realEstate, corporateCommercial];

export function getPillar(slug: string): Pillar | undefined {
  return pillars.find((p) => p.slug === slug);
}

export function getPillarByEnSlug(slugEn: string): Pillar | undefined {
  return pillars.find((p) => p.slugEn === slugEn);
}

export function getSubPage(pillarSlug: string, subSlug: string) {
  const pillar = getPillar(pillarSlug);
  const subPage = pillar?.subPages.find((s) => s.slug === subSlug);
  if (!pillar || !subPage) return undefined;
  return { pillar, subPage };
}

export function getSubPageByEnSlug(pillarSlugEn: string, subSlugEn: string) {
  const pillar = getPillarByEnSlug(pillarSlugEn);
  const subPage = pillar?.subPages.find((s) => s.slugEn === subSlugEn);
  if (!pillar || !subPage) return undefined;
  return { pillar, subPage };
}

export { familyCivil, realEstate, corporateCommercial };
