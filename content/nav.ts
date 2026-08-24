import { pillars } from "./practice-areas";
import { mediationSubPages } from "./mediation";
import { immigrationEl, immigrationEn } from "./immigration";

export type NavChild = { label: string; href: string };
export type NavItem = { label: string; href: string; children?: NavChild[] };

// Greek main-site navigation: About, the four pillars, Mediation, Contact —
// visible on every page per spec, each pillar expandable to its sub-pages.
export const mainNav: NavItem[] = [
  { label: "Σχετικά", href: "/sxetika" },
  {
    label: pillars[0].title,
    href: `/${pillars[0].slug}`,
    children: pillars[0].subPages.map((s) => ({ label: s.title, href: `/${pillars[0].slug}/${s.slug}` })),
  },
  {
    label: pillars[1].title,
    href: `/${pillars[1].slug}`,
    children: pillars[1].subPages.map((s) => ({ label: s.title, href: `/${pillars[1].slug}/${s.slug}` })),
  },
  {
    label: pillars[2].title,
    href: `/${pillars[2].slug}`,
    children: pillars[2].subPages.map((s) => ({ label: s.title, href: `/${pillars[2].slug}/${s.slug}` })),
  },
  {
    label: immigrationEl.title,
    href: `/${immigrationEl.slug}`,
    children: immigrationEl.subPages.map((s) => ({ label: s.title, href: `/${immigrationEl.slug}/${s.slug}` })),
  },
  {
    label: "Διαμεσολάβηση",
    href: "/diamesolavisi",
    children: mediationSubPages.map((s) => ({ label: s.title, href: `/diamesolavisi/${s.slug}` })),
  },
  { label: "Επικοινωνία", href: "/epikoinonia" },
];

export const footerNav: NavChild[] = [
  { label: "Νομικά Νέα", href: "/nomika-nea" },
  { label: "Πολιτική Απορρήτου", href: "/apporrito" },
];

// English mirror of mainNav — same shape, English labels/slugs, used by the
// entire /en/... route tree (not just Immigration).
export const mainNavEn: NavItem[] = [
  { label: "About", href: "/en/about" },
  {
    label: pillars[0].titleEn!,
    href: `/en/${pillars[0].slugEn}`,
    children: pillars[0].subPages.map((s) => ({ label: s.titleEn!, href: `/en/${pillars[0].slugEn}/${s.slugEn}` })),
  },
  {
    label: pillars[1].titleEn!,
    href: `/en/${pillars[1].slugEn}`,
    children: pillars[1].subPages.map((s) => ({ label: s.titleEn!, href: `/en/${pillars[1].slugEn}/${s.slugEn}` })),
  },
  {
    label: pillars[2].titleEn!,
    href: `/en/${pillars[2].slugEn}`,
    children: pillars[2].subPages.map((s) => ({ label: s.titleEn!, href: `/en/${pillars[2].slugEn}/${s.slugEn}` })),
  },
  {
    label: immigrationEn.title,
    href: `/en/${immigrationEn.slug}`,
    children: immigrationEn.subPages.map((s) => ({ label: s.title, href: `/en/${immigrationEn.slug}/${s.slug}` })),
  },
  {
    label: "Mediation",
    href: "/en/mediation",
    children: mediationSubPages.map((s) => ({ label: s.titleEn!, href: `/en/mediation/${s.slugEn}` })),
  },
  { label: "Contact", href: "/en/contact" },
];

export const footerNavEn: NavChild[] = [
  { label: "Legal Insights", href: "/en/insights" },
  { label: "Privacy Policy", href: "/en/privacy" },
];
