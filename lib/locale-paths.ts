import { pillars } from "@/content/practice-areas";
import { mediationSubPages } from "@/content/mediation";
import { immigrationEl, immigrationEn } from "@/content/immigration";
import { insightPosts } from "@/content/insights";

// Builds the full Greek<->English path map once at module load, from the
// same content data every page already renders from — so the header-level
// language switch always lands on the precise equivalent page, not just the
// other language's homepage.

const STATIC_PAIRS: [string, string][] = [
  ["/", "/en"],
  ["/sxetika", "/en/about"],
  ["/epikoinonia", "/en/contact"],
  ["/apporrito", "/en/privacy"],
  ["/nomika-nea", "/en/insights"],
  ["/diamesolavisi", "/en/mediation"],
];

const elToEn = new Map<string, string>();
const enToEl = new Map<string, string>();

function addPair(el: string, en: string) {
  elToEn.set(el, en);
  enToEl.set(en, el);
}

for (const [el, en] of STATIC_PAIRS) addPair(el, en);

for (const pillar of pillars) {
  if (!pillar.slugEn) continue;
  addPair(`/${pillar.slug}`, `/en/${pillar.slugEn}`);
  for (const sub of pillar.subPages) {
    if (!sub.slugEn) continue;
    addPair(`/${pillar.slug}/${sub.slug}`, `/en/${pillar.slugEn}/${sub.slugEn}`);
  }
}

for (const sub of mediationSubPages) {
  if (!sub.slugEn) continue;
  addPair(`/diamesolavisi/${sub.slug}`, `/en/mediation/${sub.slugEn}`);
}

immigrationEl.subPages.forEach((sub, i) => {
  const enSub = immigrationEn.subPages[i];
  if (!enSub) return;
  addPair(`/${immigrationEl.slug}/${sub.slug}`, `/en/${immigrationEn.slug}/${enSub.slug}`);
});

for (const post of insightPosts) {
  if (!post.slugEn) continue;
  addPair(`/nomika-nea/${post.slug}`, `/en/insights/${post.slugEn}`);
}

/**
 * Returns the equivalent path in the other language for a given pathname,
 * falling back to that language's homepage when no precise match exists
 * (e.g. a 404 or a route added without updating this map yet).
 */
export function getEquivalentPath(pathname: string, fromLocale: "el" | "en"): string {
  const clean = pathname.replace(/\/$/, "") || "/";
  if (fromLocale === "el") return elToEn.get(clean) ?? "/en";
  return enToEl.get(clean) ?? "/";
}
