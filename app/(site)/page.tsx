import Link from "next/link";
import type { Metadata } from "next";
import Container from "@/components/Container";
import { CardLink } from "@/components/Card";
import CTASection from "@/components/CTASection";
import GeometricAccent from "@/components/GeometricAccent";
import { pillars } from "@/content/practice-areas";
import { immigrationEl } from "@/content/immigration";

export const metadata: Metadata = {
  title: "Δικηγόρος · Διαμεσολαβήτρια, Αθήνα",
  description:
    "Ατομική δικηγορία στην Αθήνα: οικογενειακό, αστικό, εμπορικό δίκαιο, ακίνητα και μεταναστευτικό δίκαιο. Πιστοποιημένη διαμεσολαβήτρια (Ν.4640/2019).",
  openGraph: {
    title: "AKP Law — Δικηγόρος · Διαμεσολαβήτρια, Αθήνα",
    description:
      "Ατομική δικηγορία στην Αθήνα: οικογενειακό, αστικό, εμπορικό δίκαιο, ακίνητα και μεταναστευτικό δίκαιο.",
  },
};

export default function HomePage() {
  return (
    <>
      {/*
        Fraud/impersonation warning banner — intentionally not shipped at
        launch. Worth adding once the site has enough traffic to be a
        plausible impersonation target.

        <FraudWarningBanner />
      */}

      <section className="relative overflow-hidden border-b border-accent-soft/50 bg-bg-alt">
        <GeometricAccent className="pointer-events-none absolute -right-16 -top-16 h-80 w-80 sm:h-[28rem] sm:w-[28rem]" />
        <Container className="relative py-16 sm:py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-wide text-accent">Δικηγόρος · Διαμεσολαβήτρια</p>
            <h1 className="mt-3 text-4xl font-extrabold leading-tight text-ink sm:text-5xl">
              Νομική καθοδήγηση με σαφήνεια, σε κάθε στάδιο της υπόθεσής σας
            </h1>
            <p className="mt-5 text-lg text-ink-soft">
              Ατομική δικηγορία στην Αθήνα, με αντικείμενο το οικογενειακό και αστικό δίκαιο, τα ακίνητα, το
              εταιρικό &amp; εμπορικό δίκαιο και το μεταναστευτικό δίκαιο — καθώς και υπηρεσίες διαμεσολάβησης.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/epikoinonia"
                className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-surface hover:opacity-90"
              >
                Κλείστε Ραντεβού
              </Link>
              <Link
                href="/sxetika"
                className="rounded-full border border-accent px-6 py-3 text-sm font-semibold text-accent hover:bg-surface"
              >
                Μάθετε περισσότερα
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="max-w-2xl">
            <h2 className="text-2xl font-extrabold text-ink sm:text-3xl">Τομείς Πρακτικής</h2>
            <p className="mt-3 text-ink-soft">
              Τέσσερις βασικοί πυλώνες νομικών υπηρεσιών, οργανωμένοι ώστε να βρείτε εύκολα το θέμα που σας αφορά.
            </p>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((pillar) => (
              <CardLink key={pillar.slug} href={`/${pillar.slug}`} title={pillar.title} blurb={pillar.tagline} />
            ))}
            <CardLink
              href={`/${immigrationEl.slug}`}
              title={immigrationEl.title}
              blurb={immigrationEl.tagline}
              eyebrow="EN / ΕΛ"
            />
          </div>
        </Container>
      </section>

      <section className="border-y border-accent-soft/50 bg-bg-alt py-16 sm:py-20">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-accent">Διαμεσολάβηση</p>
              <h2 className="mt-2 text-2xl font-extrabold text-ink sm:text-3xl">
                Μια πιο ήπια οδός επίλυσης, όταν είναι εφικτή
              </h2>
              <p className="mt-4 text-ink-soft">
                Ως πιστοποιημένη διαμεσολαβήτρια (Ν.4640/2019), προσφέρουμε επίσης υπηρεσίες διαμεσολάβησης σε
                οικογενειακές, εμπορικές και αστικές διαφορές — μια διαδικασία όπου κανένα μέρος δεν εκπροσωπείται
                μονομερώς, και ο στόχος είναι τα ίδια τα μέρη να καταλήξουν σε συμφωνία.
              </p>
              <Link href="/diamesolavisi" className="mt-5 inline-block text-sm font-semibold text-accent hover:underline">
                Περισσότερα για τη Διαμεσολάβηση →
              </Link>
            </div>
            <div className="rounded-card border border-accent-soft/60 bg-surface p-6">
              <ul className="space-y-3 text-sm text-ink">
                <li className="flex gap-2">
                  <span aria-hidden="true" className="text-accent">✓</span> Ουδέτερος ρόλος — καμία πλευρά δεν εκπροσωπείται
                </li>
                <li className="flex gap-2">
                  <span aria-hidden="true" className="text-accent">✓</span> Συζήτηση με δομή, σε ιδιωτικό και εμπιστευτικό πλαίσιο
                </li>
                <li className="flex gap-2">
                  <span aria-hidden="true" className="text-accent">✓</span> Η συμφωνία που προκύπτει μπορεί να αποκτήσει εκτελεστό τίτλο
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-center">
            <div className="mx-auto aspect-square w-48 rounded-full bg-bg-alt sm:w-64 lg:mx-0" aria-hidden="true" />
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-accent">Σχετικά</p>
              <h2 className="mt-2 text-2xl font-extrabold text-ink sm:text-3xl">Λίγα λόγια για τη δικηγόρο</h2>
              <p className="mt-4 text-ink-soft">
                Δικηγόρος Αθηνών και πιστοποιημένη διαμεσολαβήτρια, με αντικείμενο το οικογενειακό, αστικό,
                εμπορικό και μεταναστευτικό δίκαιο. Η προσέγγιση δίνει έμφαση στην κατανοητή επεξήγηση της
                διαδικασίας, ώστε κάθε πελάτης να γνωρίζει τι να περιμένει σε κάθε στάδιο.
              </p>
              <Link href="/sxetika" className="mt-5 inline-block text-sm font-semibold text-accent hover:underline">
                Δείτε το πλήρες βιογραφικό →
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <Container className="pb-20">
        <CTASection locale="el" />
      </Container>
    </>
  );
}
