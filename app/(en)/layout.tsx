import type { Metadata } from "next";
import "../globals.css";
import { bodyFont } from "@/lib/fonts";
import ThemeScript from "@/components/ThemeScript";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { mainNavEn } from "@/content/nav";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.akplaw.gr"),
  title: {
    default: "AKP Law — Lawyer · Mediator, Athens",
    template: "%s | AKP Law",
  },
  description:
    "Sole legal practice in Athens: family, civil, corporate and real estate law, plus immigration law and mediation. Certified mediator (Law 4640/2019).",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "AKP Law",
  },
  robots: { index: true, follow: true },
};

export default function EnglishSiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={bodyFont.variable}>
      <head>
        <ThemeScript />
      </head>
      <body className="min-h-screen bg-bg font-sans text-ink antialiased flex flex-col">
        <Header nav={mainNavEn} locale="en" homeHref="/en" contactHref="/en/contact" />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer locale="en" homeHref="/en" privacyHref="/en/privacy" insightsHref="/en/insights" />
      </body>
    </html>
  );
}
