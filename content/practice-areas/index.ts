import type { Pillar } from "../types";
import { familyInheritance } from "./family-inheritance";
import { realEstate } from "./real-estate";
import { goldenVisa } from "./golden-visa";
import { corporateCommercial } from "./corporate-commercial";
import { immigration } from "./immigration";

// The five practice groups rendered by the dynamic [pillar] / [pillar]/[subpage]
// route templates (Greek) and en/[pillar] / en/[pillar]/[subpage] (English),
// in the reviewed nav order. Mediation is handled by its own hand-written
// routes (distinct, non-advocacy voice) and is not in this array.
export const pillars: Pillar[] = [
  familyInheritance,
  realEstate,
  goldenVisa,
  corporateCommercial,
  immigration,
];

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

export { familyInheritance, realEstate, goldenVisa, corporateCommercial, immigration };
