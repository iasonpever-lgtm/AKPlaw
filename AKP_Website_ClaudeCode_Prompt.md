# Claude Code build prompt — AKP Law Firm website (Next.js)

Copy everything below the line into Claude Code as your first message in a fresh Next.js project (or paste it into `CLAUDE.md` at the repo root so it's loaded automatically). It is written as a direct instruction to the coding agent.

---

## 1. Project

Build the marketing website for **AKP Law Firm** — a solo Greek lawyer (ατομική δικηγορία) in general civil, family, real estate, corporate/commercial, and immigration practice, who is also a certified mediator (διαμεσολαβήτρια). This is a content-first, trust-building brochure site: no client portal, no case-management features, no e-commerce. The goal is a prospective client reading a page and deciding to book a consultation.

**Stack**
- Next.js 14+, App Router, TypeScript.
- Tailwind CSS for styling.
- `next-intl` (or the App Router's built-in `[locale]` segment pattern) for the bilingual EN/GR requirement on Immigration pages — see §7.
- Static generation (`generateStaticParams` / SSG) for every content page — this site has no per-request dynamic data.
- Deploy target: Vercel-compatible output (no custom server).
- No CMS required for v1 — content lives in TypeScript/MDX data files so it's easy to hand-edit later. Structure the data layer (see §8) so a CMS could be bolted on later without a rewrite.

## 2. Design system — "Desert Rose"

Use these exact tokens. Implement as CSS custom properties on `:root` plus a matching Tailwind theme extension, with light mode as default and a dark-mode variant driven by `prefers-color-scheme` (and an optional manual toggle via a `data-theme` attribute, same pattern as the color-scheme handling below).

```css
:root {
  --bg: #f7f1ec;          /* page background */
  --bg-alt: #ecdccc;      /* section bands, secondary panels ("Sand") */
  --surface: #fdfaf7;     /* cards, form fields */
  --ink: #341a28;         /* primary text, headings */
  --ink-soft: #7a5568;    /* secondary/muted text */
  --accent: #a86c5c;      /* links, CTAs, active states ("Clay") */
  --accent-soft: #d4a5a5; /* secondary accent, tags, highlights ("Dusty Rose") */
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    --bg: #23101a;
    --bg-alt: #331828;
    --surface: #2c1421;
    --ink: #f4e6ea;
    --ink-soft: #c9a1af;
    --accent: #e6b39f;
    --accent-soft: #d4a5a5;
  }
}
:root[data-theme="dark"] {
  --bg: #23101a;
  --bg-alt: #331828;
  --surface: #2c1421;
  --ink: #f4e6ea;
  --ink-soft: #c9a1af;
  --accent: #e6b39f;
  --accent-soft: #d4a5a5;
}
```

```js
// tailwind.config.ts — theme.extend.colors
colors: {
  bg: 'var(--bg)',
  'bg-alt': 'var(--bg-alt)',
  surface: 'var(--surface)',
  ink: 'var(--ink)',
  'ink-soft': 'var(--ink-soft)',
  accent: 'var(--accent)',
  'accent-soft': 'var(--accent-soft)',
}
```

**Typography**: Libre Franklin (Google Fonts) for both headings and body — bold/black weights for headings, regular/medium for body. It's a single grotesque family (no serif pairing needed) and has full Greek-alphabet coverage, which matters since a meaningful share of this site's copy is Greek. Load via `next/font/google`.

**Visual tone**: warm, calm, professional — not a stereotypical "corporate law firm" navy-and-gold look, and not a boutique-fashion look either despite the palette's origin. Generous whitespace, soft rounded corners (8–12px) on cards, subtle shadows, no stock-photo gavels/scales-of-justice clichés. Prefer a real (or realistic placeholder) portrait photo of the lawyer plus simple line-art or abstract geometric accents in the accent colors over generic legal iconography.

**Never use `--accent`/`--accent-soft` for status/semantic meaning** (errors, warnings) — those get their own conventional red/amber/green, kept separate from the brand palette.

## 3. Global requirements

- Fully responsive: mobile-first, test at 375px / 768px / 1280px+.
- WCAG 2.1 AA: color contrast (verify `--ink` on `--bg` and `--accent` on `--surface` pass), keyboard navigation, visible focus states, semantic HTML landmarks, `alt` text on all images.
- SEO: per-page `<title>`/meta description, Open Graph tags, a sitemap.xml, semantic heading hierarchy (one `<h1>` per page). Target Greek search terms for the Greek pages (e.g. "διαζύγιο με συναίνεση", "επιμέλεια τέκνων", "σύσταση ΙΚΕ") — write meta descriptions accordingly rather than literal English translations.
- Every practice-area page and sub-page ends with a consultation-booking CTA (not just the homepage/contact page).
- Footer on every page: Bar registration details placeholder, office address placeholder, a data-privacy/GDPR notice link, and the standard disclaimer that site content is general information, not legal advice for any specific situation.
- No cookie/tracking scripts beyond what's strictly necessary unless the client specifies analytics later — leave a clearly marked placeholder, don't wire up Google Analytics by default.

## 4. Legal-advertising compliance — this shapes every word of copy

Greek Lawyers' Code (Ν.4194/2013, Άρθρο 40 / Article 40) restricts how lawyers may advertise. Violations carry administrative fines (€1,000–€10,000) and repeat violations can suspend the right to practise. Apply this to **every page you write**, not just a legal-disclaimer footer:

**Permitted:** listing practice areas and specific services plainly; academic credentials, Bar membership, certifications (including the mediator/διαμεσολαβήτρια credential); contact details and consultation booking; plain-language explanations of process, procedure, and what a client should expect.

**Prohibited — do not generate any of this, even as placeholder/lorem-ipsum-style filler:**
- Comparisons to other lawyers ("better than", "leading", "#1").
- Case counts or success/win-rate claims ("500+ clients", "95% success rate").
- Client testimonials or star ratings of any kind — do not scaffold a testimonials section/component at all.
- Aggressive client-hunting language, urgency pressure tactics, or superlatives generally.

Trust-building comes from clarity and depth of process explanation instead — see the page specs below.

## 5. Sitemap

```
Home
├── About / Bio
├── Family & Civil Law
│   ├── Family Law
│   ├── Inheritance & Succession
│   ├── Property & Ownership Disputes
│   └── Contracts & Civil Claims
├── Real Estate
│   ├── Buying & Selling Property
│   ├── Cadastre & Title Issues
│   ├── Planning & Building Compliance
│   └── Leases & Condominiums
├── Corporate & Commercial
│   ├── Company Formation
│   ├── Commercial Contracts & IP
│   ├── Debt Recovery & Commercial Disputes
│   └── Employment Contracts
├── Immigration (EN/GR — see §7)
│   ├── Residence Permits & Status
│   ├── Citizenship, Asylum & Family Reunification
│   └── Immigration Appeals & Detention
├── Mediation (separate voice — see §9)
│   ├── Family Mediation
│   └── Commercial & Civil Mediation
└── Contact
```

Main nav: About, the four pillars, Mediation, Contact — visible on every page, not collapsed into a mega-menu on desktop. Each pillar in the nav can expand to show its sub-pages (dropdown or mega-menu on hover/tap).

## 6. Page-by-page content

For every service list below: **do not just render a bare bullet list.** Each sub-page should open with one plain-language orienting paragraph (who this page is for), then present the services grouped as shown, and where a service is marked **[Litigation]** vs **[Advisory]** vs **[Out-of-court]** vs **[Mixed]**, make that distinction visible to the reader — e.g. two labelled groups or a small tag per item — because knowing "does my situation need to go to court, or can this be resolved by agreement" is genuinely useful information for a first-time visitor, not just internal taxonomy. Follow the VLC Law pattern researched earlier: real depth (what the process looks like, roughly how long it takes, what the client should bring to a first meeting) rather than one-line service names with no context. Do not invent specific timeframes, fees, or success rates — write process descriptions in general terms and point to "discuss your specific timeline at consultation" instead.

### Home
- Hero: name, "Δικηγόρος - Διαμεσολαβήτρια" (or EN equivalent) framing, one-sentence value proposition, primary CTA (book consultation).
- Four pillar cards (Family & Civil Law · Real Estate · Corporate & Commercial · Immigration) each linking to its landing page, plus a distinct card/section for Mediation.
- Short About teaser linking to the full About page.
- No fraud/impersonation warning banner at launch (that's a pattern worth adding later once the site has enough traffic to be worth impersonating — leave a commented-out placeholder component, don't ship it live).

### About / Bio
- Credentials, Bar membership, mediator certification, education, languages spoken.
- Plain-language description of how she works (initial consultation format, communication style) — no superlatives.

### Family & Civil Law (pillar landing page)
One orienting paragraph, then four sub-page cards with a one-line description each, then CTA.

**Family Law** (14 services)
- Advisory/drafting: Drafting the written agreement on custody, contact and child maintenance · Agreement on matrimonial property regime / community of property · Drafting and dissolving a cohabitation agreement
- Out-of-court: Consensual divorce (notarial / fully digital via gov.gr)
- Litigation: Contested divorce action for irretrievable breakdown · Action for annulment or declaration of non-existence of marriage · Action for child maintenance · Action for spousal maintenance during separation and after divorce · Action to regulate parental responsibility and custody · Action to regulate parent-child contact · Action for participation in acquisitions (matrimonial property claim) · Action for judicial recognition of paternity · Petition for adoption of a minor (domestic) · Petition for court authorisation to act on a minor's property

**Inheritance & Succession** (14 services)
- Advisory/drafting: Preparing and advising on a holographic will · Preparing a public or secret will · Estate planning through lifetime gifts and parental provisions · Notarial acceptance of inheritance and registration · Filing the inheritance tax return
- Out-of-court: Declaration of renunciation of inheritance
- Litigation: Publication of a will and declaration of a holographic will as valid · Action for the forced share or its completion · Action to annul a will (mistake, fraud, duress, defect of form or capacity) · Challenge to disinheritance · Appointment of a curator for a vacant estate
- Mixed: Renunciation on behalf of a minor heir · Acceptance of inheritance under benefit of inventory · Partition of the estate among co-heirs

**Property & Ownership Disputes** (15 services)
- Advisory/drafting: Title due diligence on immovable property · Creating a real servitude, usufruct or right of habitation · Out-of-court notarial partition and dissolution of co-ownership
- Litigation: Application for registration of a prenotation of mortgage · Rei vindicatio – action for recovery of ownership · Declaratory action establishing ownership · Negatory action against interference with ownership · Action for dispossession or disturbance of possession · Interim measures protecting possession · Establishing ownership by extraordinary adverse possession · Establishing ownership by ordinary adverse possession · Adverse possession against the State on State private land · Action to correct an inaccurate initial cadastral entry · Application to correct an "unknown owner" cadastral entry · Judicial partition of jointly-owned property

**Contracts & Civil Claims** (12 services)
- Advisory/drafting: Drafting and reviewing a private written agreement · Drafting a preliminary contract for transfer of immovable property · Drafting a mandate / independent services agreement
- Out-of-court: Extrajudicial notice, termination and rescission of contract · Acting as legal counsel in mediation (initial session and full mediation) · Drafting and serving an extrajudicial declaration, demand or protest
- Litigation: Action for unpaid rent and use-and-occupation damages · Action for unjust enrichment (principal or subsidiary basis) · Application for interim measures provisionally regulating a situation · Order for restitution of leased premises on expiry of the lease · Eviction action (ordinary route)
- Mixed: Enforcement of a penalty clause and forfeiture/return of earnest money

### Real Estate (pillar landing page)
One orienting paragraph, four sub-page cards, CTA.

**Buying & Selling Property** (8 services)
20-year title search at the Land Registry · Cadastral folio and diagram check · Full property legal due diligence · Drafting preliminary sale agreement / reservation agreement · Reviewing/drafting the sale-purchase deed · Attending the notarial signing · Registration of the deed and issue of certificate · Parental gift / donation of property

**Cadastre & Title Issues** (4 services)
Correcting an "unknown owner" registration · Property declaration during cadastral survey · Application to correct a manifest error · Removal of a mortgage prenotation by a certified lawyer

**Planning & Building Compliance** (5 services)
Legal support for legalising unauthorised construction · Checking engineer's certificate and Electronic Building ID pre-transfer · Legalisation of unauthorised construction · Appeal against an unauthorised-construction inspection report · Building-permit objections before the ΣΥΠΟΘΑ committee

**Leases & Condominiums** (3 services)
Horizontal/vertical property division and building regulation · Commercial lease drafting and negotiation · Eviction interim relief and use-compensation claim

*(This pillar is deliberately transactional/document-and-process framed — title work, conveyancing, compliance checks — as distinct from the ownership-dispute litigation covered under Family & Civil Law's "Property & Ownership Disputes" page. Cross-link the two pages to each other.)*

### Corporate & Commercial (pillar landing page)
One orienting paragraph, four sub-page cards, CTA.

**Company Formation** (9 services)
Incorporation of a Private Company (IKE) via e-ΥΜΣ using the standardised template · Drafting bespoke IKE articles including non-capital and guarantee contributions · Incorporation of a single-member IKE · Setting up a sole proprietorship — GEMI registration, tax commencement, social-security registration · Pre-approval and reservation of the company name and distinctive title in GEMI · Amendment of the articles of association and consolidation into a single text · Drafting board of directors' minutes and managers' resolutions · Appointment, removal and resignation of managers / board members and regulation of representation · Dissolution and liquidation of an OE / EE / IKE and deletion from GEMI

**Commercial Contracts & IP** (7 services)
Drafting a goods supply agreement · Drafting an (exclusive) distribution agreement · Drafting a B2B services / works contract with an SLA · Drafting a one-way or mutual non-disclosure agreement · Drafting a commercial lease · Non-compete and non-solicitation covenants for executives and contractors · Copyright infringement: cease-and-desist, interim relief, action

**Debt Recovery & Commercial Disputes** (10 services)
Obtaining a payment order based on invoices and a commercial contract · Obtaining a payment order on a dishonoured cheque · Obtaining a payment order on a bill of exchange or promissory note · Action to annul a resolution of an AE general meeting · Action for a declaration that a general meeting resolution is void · Derivative/company action for the liability of directors or managers · Application for an extraordinary audit and exercise of a shareholder's/member's information rights · Petition for the exclusion of a partner/member or for judicial withdrawal (OE/EE/IKE) · Action and interim measures for unfair competition (cease-and-desist, removal, damages) · Trade-secret protection — formal notice, interim measures and action

**Employment Contracts** (5 services)
Drafting an open-ended employment contract · Fixed-term / project contract drafting · Probation-period clause · Post-termination non-compete clause · Confidentiality / trade-secret clause

### Immigration (pillar landing page — bilingual, see §7)
One orienting paragraph framed as "we help with" rather than "specialists in" (see §7 on why), three sub-page cards, CTA.

**Residence Permits & Status** (5 services)
Work-based residence permit issue and renewal · Investor residence permit (Golden Visa) · Digital nomad and financially independent person permits · Long-term resident status and ten-year permit · EU citizen registration and family member residence card

**Citizenship, Asylum & Family Reunification** (5 services)
Naturalisation application · Citizenship by birth or schooling in Greece · Representation of an asylum applicant at first instance · Asylum appeal to the Independent Appeals Committee · Family reunification application and appeal

**Immigration Appeals & Detention** (2 services)
Annulment application against a permit refusal or appeals decision · Objections against detention and a return decision

### Contact
Consultation-booking form (name, email, phone, brief matter description, preferred contact method), office address/map placeholder, phone/email, office hours. Keep the form itself simple — no case-intake questionnaire at this stage.

## 7. Immigration bilingual requirement

Unlike the rest of the site, a meaningful share of Immigration clients (Golden Visa applicants, asylum seekers, family-reunification cases) do not read Greek. Implement the Immigration pillar (landing + all three sub-pages) with a genuine EN/GR toggle — full translated content on both sides, not machine-translated filler — following the `[locale]` App Router pattern so `/en/immigration/...` and `/immigration/...` (or `/el/immigration/...`) both resolve to real content. The rest of the site (Family & Civil, Real Estate, Corporate & Commercial, Mediation, About, Contact) is Greek-only for v1; structure the i18n setup so extending bilingual support sitewide later is straightforward, but don't build out full EN copy for the other pillars now.

Also note in the page copy itself (both languages) — plain and factual, not a hedge that undermines confidence — that this is a newer area of practice for the firm ("we help clients with..." rather than claims of specialist track record), consistent with §4's ban on unverifiable success claims anyway.

## 8. Content data layer

Structure practice-area content as typed data (e.g. `content/practice-areas/*.ts` or MDX per sub-page) with a shape roughly like:

```ts
type ServiceItem = {
  name: string;
  nameEl?: string;
  type: 'advisory' | 'litigation' | 'out-of-court' | 'mixed';
};

type SubPage = {
  slug: string;
  title: string;
  intro: string;
  services: ServiceItem[];
};

type Pillar = {
  slug: string;
  title: string;
  intro: string;
  subPages: SubPage[];
};
```

This keeps the service lists in §6 as structured data the lawyer (or a future non-technical editor) can amend without touching layout code, and makes the litigation/advisory/out-of-court/mixed tagging in §6 renderable as a consistent visual tag component across every sub-page.

## 9. Mediation — separate section, distinct voice

She holds a mediator certification (Ν.4640/2019, διαμεσολαβήτρια). A mediator is neutral by design — not an advocate for one side — so this section should read and feel different from the rest of the site: warmer, process-oriented copy ("a faster and less adversarial way to resolve this" rather than "we will fight for you"). Put the mediator credential in the site's headline/bio, not buried as a footnote.

**Family Mediation** — parenting plans, divorce-related financial terms.
**Commercial & Civil Mediation** — contract and payment disputes, neighbour and condominium disputes.

**Do not advertise mediation for banking, financial-services, or debt/NPL-related disputes on this site.** This is a deliberate scope limit, not an oversight — leave no placeholder or "coming soon" language suggesting it's planned. If you generate any FAQ or "what disputes can be mediated" content, keep examples within the family/general-commercial/civil scope above.

## 10. Explicit exclusions — do not add these anywhere on the site

- **Tax law** as a practice area or service listing (descoped by client decision — the two tax-adjacent line items that do appear, filing an inheritance-tax return and routine tax registration during company setup, are administrative steps folded into Succession and Company Formation respectively, not a tax-advisory offering — do not create a standalone "Tax" nav item, page, or section).
- **Banking, NPL (non-performing loans), debt-collection defence, or foreclosure-defence** services, anywhere, including as blog topics or FAQ examples. This is a firm conflict-of-interest boundary, not a content gap — do not scaffold placeholder pages for it "to fill in later."
- Testimonials, star ratings, or any user-generated review widget/component (see §4).
- Any "X years combined experience," "500+ clients," "top-rated" or comparative superlative copy (see §4).
- A live Google Analytics/tracking integration by default (see §3).

## 11. Nice-to-have, not required for v1

- A lightweight "Νομικά Νέα" (legal-news) blog/insights section for SEO and authority-building, targeting real Greek search terms — competitor research (Olga Ntova's site) shows this pattern working well for solo family-law practices. Scaffold the route and content-model (`content/insights/*.mdx`) even if you only stub 1–2 example posts.
- Dark-mode toggle exposed in the UI (the token system in §2 already supports it via `data-theme`).

---

*Design tokens sourced from the AKP Law Firm "Desert Rose" brand palette (confirmed client decision). Service architecture and content scope sourced from the crystallized 118-service, 4-pillar catalogue plus the separately-scoped Mediation offering (confirmed client decisions) — Tax and all conflict-of-interest-flagged services (Banking/NPL, corporate insolvency, civil-procedure enforcement work tied to the same conflict) are excluded from the public site by design.*
