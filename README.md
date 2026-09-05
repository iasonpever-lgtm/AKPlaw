# AKP Law — Marketing Website

Next.js 14 (App Router) + TypeScript + Tailwind CSS brochure site for a solo Greek law firm. Statically generated, no CMS, no backend — see [`content/`](content) for the hand-editable data layer.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (fully static output)
npm run start    # serve the production build locally
```

Deploys as-is to Vercel (no custom server, no per-request dynamic data).

## Structure

The entire site is bilingual: every page exists in Greek (default, no URL prefix) and English (under `/en/...`), with a ΕΛ/EN toggle at the end of the nav on every page. The site ships one (dark) theme — no light/dark toggle.

- `content/` — all copy and structured data. Edit here, not in `app/`.
  - `types.ts` — `ServiceItem` / `SubPage` / `Pillar` shapes shared by every practice-area page, plus `localizePillar`/`localizeSubPage` which flatten a bilingual Pillar/SubPage into a single-language view for rendering.
  - `practice-areas/*.ts` — the five practice groups: Family & Inheritance, Real Estate, Golden Visa, Corporate & Commercial, Immigration. Each Pillar/SubPage carries Greek copy in its base fields and an English mirror in the matching `*En` field (`titleEn`, `introEn`, `slugEn`, etc.). Rendered by the dynamic `[pillar]/[subpage]` routes (Greek) and `en/[pillar]/[subpage]` routes (English). **Golden Visa carries placeholder copy** (bracketed editor notes in each intro) pending final wording.
  - `mediation.ts` — Mediation section (separate voice/shape; not litigation-tagged), same `*En`-field bilingual pattern. Two sub-pages: the process, and civil & commercial disputes.
  - `insights.ts` — "Νομικά Νέα" / "Legal Insights" blog stub (nice-to-have), bilingual.
  - `nav.ts` — `mainNav` (Greek) and `mainNavEn` (English). Hardcoded to the reviewed 9-item taxonomy; header-nav labels use "&" in place of "και"/"and" (this convention is header-nav-only).
- `app/(site)/` — the Greek site (root layout sets `<html lang="el">`).
- `app/(en)/en/` — the English site (its own root layout sets `<html lang="en">`). This uses Next's [multiple root layouts](https://nextjs.org/docs/app/building-your-application/routing/route-groups#creating-multiple-root-layouts) pattern via route groups, so each language gets a correct `lang` attribute — required for WCAG 3.1.1. Route structure mirrors `app/(site)/` one-for-one (e.g. `[pillar]/[subpage]` ↔ `en/[pillar]/[subpage]`), just reading the localized view of the same content.
- `components/` — shared UI. Notable ones: `ServiceList`/`ServiceTag` (the advisory/litigation/out-of-court/mixed distinction called for on every sub-page), `LocaleSwitch` (the ΕΛ/EN toggle — takes explicit `elHref`/`enHref` from whichever page renders it, rather than parsing the URL), `CTASection` (the consultation CTA every practice page ends with).

## Adding a service or sub-page

Edit the relevant array in `content/practice-areas/*.ts` (or `mediation.ts`/`insights.ts`) — Greek fields plus their `*En` mirrors. Pages, `<title>`/meta description, sitemap entries, and `generateStaticParams` (both languages) all derive from it automatically. No route files need touching for content-only changes. New top-level items also need adding to `content/nav.ts` (which is hardcoded, not derived).

## Known substitutions from the original brief

- **Font**: the brief specified Libre Franklin, but Google Fonts does not serve a Greek subset for it (`next/font` build fails — only latin/latin-ext/vietnamese are available), which is disqualifying given most of the site's copy is Greek. Substituted **Inter** (same single-family pairing, full Greek coverage including weight 900). See `lib/fonts.ts`.
- **Theme**: the site ships a single dark palette only (client decision, 2026-09 review). The former light-mode tokens and the `ThemeToggle`/`ThemeScript` components were removed. The "Desert Rose" light values remain valid for print/Word deliverables elsewhere in this project.

## Still placeholder — fill in before launch

- Office address, phone number, contact hours (`components/Footer.tsx`, `app/(site)/epikoinonia/page.tsx`) — flagged with the `.placeholder-flag` dashed underline in the footer. Bar registration *number* was deliberately removed (Greek Lawyers' Code Art. 40).
- **Golden Visa** section (`content/practice-areas/golden-visa.ts`) — pillar + all 3 sub-pages carry placeholder copy (factual outlines only), flagged with bracketed `[Προς οριστικοποίηση: …]` notes.
- `app/(site)/sxetika/page.tsx` / `app/(en)/en/about/page.tsx` — the "My approach" credentials page still has a `[Μεταπτυχιακός τίτλος]` placeholder and a portrait placeholder; confirm the first-person voice and whether to name the lawyer.
- Lawyer portrait photo (currently an empty `bg-alt` block on the Home and About pages).
- Office map embed on the Contact page.
- Contact form has no backend wired up yet — it validates and shows a confirmation state client-side only. Wire `handleSubmit` in `components/ContactForm.tsx` to an email service or API route.
- `FraudWarningBanner` is intentionally commented out (see `components/Footer.tsx` and the Home page) — add it once the site has enough traffic to be a plausible impersonation target.
- Analytics: none wired by default per spec. A placeholder note lives on `/apporrito` (privacy policy).
