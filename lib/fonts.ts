import { Inter, Cormorant_Garamond } from "next/font/google";

// The brief specified Libre Franklin, but Google Fonts does not serve a
// Greek subset for it (next/font build fails: "Unknown subset `greek`" —
// only latin/latin-ext/vietnamese are available), which is disqualifying
// given most of this site's copy is Greek. Inter is the substitute: a
// comparable warm, professional grotesque with full Greek coverage
// (including weight 900 for headings) and the same single-family pairing
// the brief called for.
export const bodyFont = Inter({
  subsets: ["latin", "greek"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
  display: "swap",
});

// Logo-only display serif (2026-12-26, "A / Anna · K / Kouroupaki · P / —
// Law Office & Mediation —" lockup). Latin subset only — the logo's name
// and tagline are a fixed brand element, always shown in Latin script on
// both the Greek and English site — so no Greek subset is needed here.
export const logoFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-logo",
  display: "swap",
});
