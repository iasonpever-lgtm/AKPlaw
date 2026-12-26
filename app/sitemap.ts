import type { MetadataRoute } from "next";
import { pillars } from "@/content/practice-areas";
import { mediationSubPages } from "@/content/mediation";
import { insightPosts } from "@/content/insights";

const BASE = "https://www.akplaw.gr";

export default function sitemap(): MetadataRoute.Sitemap {
  // /sxetika and /en/about are redirects now (merged into Επικοινωνία /
  // Contact, 2026-12-26) — left out of the sitemap since they're no longer
  // canonical content of their own.
  const staticRoutes = ["/", "/diamesolavisi", "/epikoinonia", "/apporrito", "/nomika-nea"];
  const staticRoutesEn = ["/en", "/en/mediation", "/en/contact", "/en/privacy", "/en/insights"];

  const pillarRoutes = pillars.flatMap((pillar) => [
    `/${pillar.slug}`,
    ...pillar.subPages.map((sub) => `/${pillar.slug}/${sub.slug}`),
  ]);

  const pillarRoutesEn = pillars.flatMap((pillar) => [
    `/en/${pillar.slugEn}`,
    ...pillar.subPages.map((sub) => `/en/${pillar.slugEn}/${sub.slugEn}`),
  ]);

  const mediationRoutes = mediationSubPages.map((sub) => `/diamesolavisi/${sub.slug}`);
  const mediationRoutesEn = mediationSubPages.map((sub) => `/en/mediation/${sub.slugEn}`);

  const insightRoutes = insightPosts.map((post) => `/nomika-nea/${post.slug}`);
  const insightRoutesEn = insightPosts.map((post) => `/en/insights/${post.slugEn}`);

  const all = [
    ...staticRoutes,
    ...staticRoutesEn,
    ...pillarRoutes,
    ...pillarRoutesEn,
    ...mediationRoutes,
    ...mediationRoutesEn,
    ...insightRoutes,
    ...insightRoutesEn,
  ];

  return all.map((path) => ({
    url: `${BASE}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
