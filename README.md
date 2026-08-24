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

The entire site is bilingual: every page exists in Greek (default, no URL prefix) and English (under `/en/...`), with a ΕΛ/EN toggle in the top-right of every page.

- `content/` — all copy and structured data. Edit here, not in `app/`.
  - `types.ts` — `ServiceItem` / `SubPage` / `Pillar` shapes shared by every practice-area page, plus `localizePillar`/`localizeSubPage` which flatten a bilingual Pillar/SubPage into a single-language view for rendering.
  - `practice-areas/*.ts` — Family & Civil, Real Estate, Corporate & Commercial. Each Pillar/SubPage carries Greek copy in its base fields and an English mirror in the matching `*En` field (`titleEn`, `introEn`, `slugEn`, etc. — same pattern as `ServiceItem.nameEn`). Rendered by the dynamic `[pillar]/[subpage]` routes (Greek) and `en/[pillar]/[subpage]` routes (English).
  - `mediation.ts` — Mediation section (separate voice/shape; not litigation-tagged), same `*En`-field bilingual pattern.
  - `immigration/{el,en}.ts` — the Immigration pillar predates the `*En`-field pattern and instead keeps fully separate `immigrationEl`/`immigrationEn` Pillar objects; `index.ts` maps Greek↔English sub-page slugs for the language switcher.
  - `insights.ts` — "Νομικά Νέα" / "Legal Insights" blog stub (nice-to-have), bilingual.
  - `nav.ts` — `mainNav` (Greek) and `mainNavEn` (English) main navigation, derived from the content above.
- `app/(site)/` — the Greek site (root layout sets `<html lang="el">`).
- `app/(en)/en/` — the English site (its own root layout sets `<html lang="en">`). This uses Next's [multiple root layouts](https://nextjs.org/docs/app/building-your-application/routing/route-groups#creating-multiple-root-layouts) pattern via route groups, so each language gets a correct `lang` attribute — required for WCAG 3.1.1. Route structure mirrors `app/(site)/` one-for-one (e.g. `[pillar]/[subpage]` ↔ `en/[pillar]/[subpage]`), just reading the localized view of the same content.
- `components/` — shared UI. Notable ones: `ServiceList`/`ServiceTag` (the advisory/litigation/out-of-court/mixed distinction called for on every sub-page), `LocaleSwitch` (the ΕΛ/EN toggle — takes explicit `elHref`/`enHref` from whichever page renders it, rather than parsing the URL), `CTASection` (the consultation CTA every practice page ends with).

## Adding a service or sub-page

Edit the relevant array in `content/practice-areas/*.ts` (or `mediation.ts`/`insights.ts`) — Greek fields plus their `*En` mirrors. Pages, `<title>`/meta description, sitemap entries, and `generateStaticParams` (both languages) all derive from it automatically. No route files need touching for content-only changes. Immigration is the exception — add the item to both `immigration/el.ts` and `immigration/en.ts` at the matching array position.

## Known substitutions from the original brief

- **Font**: the brief specified Libre Franklin, but Google Fonts does not serve a Greek subset for it (`next/font` build fails — only latin/latin-ext/vietnamese are available), which is disqualifying given most of the site's copy is Greek. Substituted **Inter** (same single-family pairing, full Greek coverage including weight 900). See `lib/fonts.ts`.
- **Accent color**: `--accent` was darkened from the spec's `#a86c5c` to `#86564a` in light mode. The original value contrasts at ~4.1:1 against `--surface` and ~3.8:1 against `--bg-alt` — both under the 4.5:1 AA floor for normal text, and `--accent` carries real text (links, nav, CTA labels). The new value clears 4.5:1 against `--bg`, `--bg-alt`, and `--surface`. Dark mode's `--accent` (`#e6b39f`) was already compliant and is unchanged. See the comment in `app/globals.css`.

## Still placeholder — fill in before launch

- Bar registration number, office address, phone number, office hours (`components/Footer.tsx`, `app/(site)/epikoinonia/page.tsx`, `app/(site)/sxetika/page.tsx`).
- Lawyer portrait photo (currently an empty `bg-alt` block on the Home and About pages).
- Office map embed on the Contact page.
- Contact form has no backend wired up yet — it validates and shows a confirmation state client-side only. Wire `handleSubmit` in `components/ContactForm.tsx` to an email service or API route.
- `FraudWarningBanner` is intentionally commented out (see `components/Footer.tsx` and the Home page) — add it once the site has enough traffic to be a plausible impersonation target.
- Analytics: none wired by default per spec. A placeholder note lives on `/apporrito` (privacy policy).
