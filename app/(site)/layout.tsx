import type { Metadata } from "next";
import "../globals.css";
import { bodyFont } from "@/lib/fonts";
import ThemeScript from "@/components/ThemeScript";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { mainNav } from "@/content/nav";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.akplaw.gr"),
  title: {
    default: "AKP Law — Δικηγόρος · Διαμεσολαβήτρια, Αθήνα",
    template: "%s | AKP Law",
  },
  description:
    "Ατομική δικηγορία στην Αθήνα: οικογενειακό, αστικό, εμπορικό δίκαιο, ακίνητα και μεταναστευτικό δίκαιο. Πιστοποιημένη διαμεσολαβήτρια.",
  openGraph: {
    type: "website",
    locale: "el_GR",
    siteName: "AKP Law",
  },
  robots: { index: true, follow: true },
};

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="el" className={bodyFont.variable}>
      <head>
        <ThemeScript />
      </head>
      <body className="min-h-screen bg-bg font-sans text-ink antialiased flex flex-col">
        <Header nav={mainNav} locale="el" />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer locale="el" />
      </body>
    </html>
  );
}
