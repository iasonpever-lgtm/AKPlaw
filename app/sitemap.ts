import type { MetadataRoute } from "next";
import { pillars } from "@/content/practice-areas";
import { mediationSubPages } from "@/content/mediation";
import { immigrationEl, immigrationEn } from "@/content/immigration";
import { insightPosts } from "@/content/insights";

const BASE = "https://www.akplaw.gr";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["/", "/sxetika", "/diamesolavisi", "/epikoinonia", "/apporrito", "/nomika-nea"];
  const staticRoutesEn = ["/en", "/en/about", "/en/mediation", "/en/contact", "/en/privacy", "/en/insights"];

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

  const immigrationRoutes = [
    `/${immigrationEl.slug}`,
    ...immigrationEl.subPages.map((sub) => `/${immigrationEl.slug}/${sub.slug}`),
    `/en/${immigrationEn.slug}`,
    ...immigrationEn.subPages.map((sub) => `/en/${immigrationEn.slug}/${sub.slug}`),
  ];

  const insightRoutes = insightPosts.map((post) => `/nomika-nea/${post.slug}`);
  const insightRoutesEn = insightPosts.map((post) => `/en/insights/${post.slugEn}`);

  const all = [
    ...staticRoutes,
    ...staticRoutesEn,
    ...pillarRoutes,
    ...pillarRoutesEn,
    ...mediationRoutes,
    ...mediationRoutesEn,
    ...immigrationRoutes,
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
