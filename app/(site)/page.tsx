import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import Container from "@/components/Container";
import { CardLink } from "@/components/Card";
import CTASection from "@/components/CTASection";
import { HeroQuickLink, CalculatorIcon, GuideIcon } from "@/components/HeroQuickLink";
import ChatWidget from "@/components/ChatWidget";
import MissionVisionCards from "@/components/MissionVisionCards";

export const metadata: Metadata = {
  title: "Δικηγόρος · Διαμεσολαβήτρια, Αθήνα",
  description:
    "Δικηγορικές υπηρεσίες στην Αθήνα σε υποθέσεις ιδιωτικού δικαίου: οικογενειακό και κληρονομικό δίκαιο, δίκαιο ακινήτων, εταιρικές και εμπορικές υποθέσεις, δίκαιο αλλοδαπών. Διαμεσολάβηση σε αστικές και εμπορικές διαφορές.",
  openGraph: {
    title: "AKP Law Office — Δικηγόρος · Διαμεσολαβήτρια, Αθήνα",
    description:
      "Δικηγορικές υπηρεσίες στην Αθήνα σε υποθέσεις ιδιωτικού δικαίου, με έμφαση στο οικογενειακό και κληρονομικό δίκαιο, στο δίκαιο ακινήτων, στις εταιρικές και εμπορικές υποθέσεις και στο δίκαιο αλλοδαπών.",
  },
};

// `image`: public-folder path to a practice-area photo (e.g. "/images/practice/family.jpg").
// Left unset until the client supplies real photos for each card — the card
// renders a soft brand-tinted placeholder in the meantime, never a stock
// gavel/scales image (house style, see GeometricAccent).
const PRACTICE_CARDS: Array<{
  number: string;
  title: string;
  blurb: string;
  href: string;
  image?: string;
  eyebrow?: string;
  featured?: boolean;
}> = [
  {
    number: "01",
    title: "Αστικό Δίκαιο",
    blurb: "Διαζύγιο, διατροφή, επιμέλεια τέκνων και κληρονομικές υποθέσεις",
    href: "/oikogeneiako-klironomiko-dikaio",
    image: "/images/practice/civil.jpg",
  },
  {
    number: "02",
    title: "Δίκαιο Ακινήτων",
    blurb: "Αγοραπωλησίες, έλεγχος τίτλων, μισθώσεις και ιδιοκτησιακές διαφορές",
    href: "/akinita",
    image: "/images/practice/real-estate.jpg",
  },
  {
    number: "03",
    title: "Εταιρικό και Εμπορικό Δίκαιο",
    blurb: "Σύσταση εταιρειών, εμπορικές συμβάσεις, είσπραξη απαιτήσεων και εργασιακές σχέσεις",
    href: "/etairiko-emporiko-dikaio",
    image: "/images/practice/corporate.jpg",
  },
];
// Golden Visa and Δίκαιο Αλλοδαπών cards removed from this homepage grid
// (2026-12-26 request) — both pages still exist and are still reachable
// (Golden Visa via its own section/links, Δίκαιο Αλλοδαπών via its content
// pages), just not featured here anymore.

const MEDIATION_POINTS = [
  {
    title: "Ουδέτερος και αμερόληπτος ρόλος",
    body: "Η διαμεσολαβήτρια διευκολύνει τον διάλογο χωρίς να εκπροσωπεί ή να ευνοεί καμία πλευρά.",
  },
  {
    title: "Δομημένη και εμπιστευτική διαδικασία",
    body: "Η συζήτηση πραγματοποιείται σε ιδιωτικό πλαίσιο, με σεβασμό στις ανάγκες και τις θέσεις κάθε μέρους.",
  },
  {
    title: "Ταχύτερη και συναινετική αντιμετώπιση",
    body: "Τα μέρη αναζητούν από κοινού μια πρακτική λύση, αποφεύγοντας, όπου είναι δυνατόν, μακρόχρονη δικαστική αντιπαράθεση.",
  },
];

const ABOUT_PARAGRAPHS = [
  "Είμαι δικηγόρος, απόφοιτη της Νομικής Σχολής του Εθνικού και Καποδιστριακού Πανεπιστημίου Αθηνών, εγγεγραμμένη στον Δικηγορικό Σύλλογο Αθηνών και διαπιστευμένη διαμεσολαβήτρια του Υπουργείου Δικαιοσύνης.",
  "Αναλαμβάνω υποθέσεις ιδιωτικού δικαίου, με ιδιαίτερη έμφαση στο οικογενειακό και κληρονομικό δίκαιο, στο δίκαιο ακινήτων, στις εταιρικές και εμπορικές υποθέσεις, καθώς και στο δίκαιο αλλοδαπών. Παράλληλα, παρέχω υπηρεσίες διαμεσολάβησης σε αστικές και εμπορικές διαφορές.",
  "Η επιλογή μου να ασκήσω τη δικηγορία ξεκινά από ένα βαθύ και διαχρονικό αίσθημα δικαιοσύνης. Από μικρή ηλικία δυσκολευόμουν να αποδεχθώ την αδικία και ένιωθα την ανάγκη να σταθώ δίπλα σε όποιον βρίσκεται στην πιο αδύναμη πλευρά μιας διαφοράς. Το αίσθημα αυτό δεν είναι για εμένα μια απλή επαγγελματική υποχρέωση· είναι η αφετηρία κάθε απόφασης — από το ποιες υποθέσεις αναλαμβάνω έως τον τρόπο που τις χειρίζομαι.",
  "Κάθε υπόθεση που μου εμπιστεύεται ένας εντολέας γίνεται δικό μου πρόβλημα. Δεν τη διαχειρίζομαι από απόσταση, ούτε την αντιμετωπίζω ως έναν ακόμη φάκελο ανάμεσα σε πολλούς. Πίσω από κάθε υπόθεση υπάρχει ένας άνθρωπος σε δύσκολη στιγμή, και αυτό καθορίζει τον τρόπο που ακούω, που συμβουλεύω και που στέκομαι δίπλα του σε όλη τη διαδικασία — ακόμη και όταν απευθύνεται σε εμένα μόνο για μία αρχική νομική γνώμη.",
  "Μιλάω καθαρά και με απλή γλώσσα: ο εντολέας γνωρίζει πάντα πού βρίσκεται η υπόθεσή του και τι μπορεί ρεαλιστικά να αναμένει, ακόμη και όταν η απάντηση δεν είναι αυτή που θα ήθελε να ακούσει. Εξηγώ τη διαδικασία, τις διαθέσιμες επιλογές και τις πιθανές δυσκολίες σε κάθε στάδιο, γιατί η νομική υποστήριξη, για εμένα, δεν περιορίζεται στον χειρισμό μιας υπόθεσης· σημαίνει να στέκομαι δίπλα στον άνθρωπο που με εμπιστεύεται και να αποτελώ την ασπίδα του απέναντι στην αδικία.",
];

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
        <Container className="relative py-16 sm:py-24">
          {/* Eyebrow + heading span the full text column on their own row,
              so the quick-links cards below (row 2) can be top-aligned with
              the paragraph rather than with this (variable-height) heading
              block — see the row-2 grid's `lg:items-start` below
              (2026-12-26 alignment request). */}
          <div className="lg:grid lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <p className="text-sm font-bold uppercase tracking-wide text-accent">Δικηγόρος · Διαμεσολαβήτρια</p>
              <h1 className="mt-3 text-4xl font-extrabold leading-tight text-ink sm:text-5xl">
                Νομική καθοδήγηση με σαφήνεια σε κάθε στάδιο της υπόθεσής σας
              </h1>
            </div>
          </div>

          <div className="mt-5 grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-8">
            <div className="lg:col-span-7">
              <p className="text-lg text-ink-soft">
                Παροχή δικηγορικών υπηρεσιών στην Αθήνα σε υποθέσεις ιδιωτικού δικαίου, με ιδιαίτερη έμφαση στο
                οικογενειακό και κληρονομικό δίκαιο, στο δίκαιο ακινήτων, στις εταιρικές και εμπορικές υποθέσεις
                και στο δίκαιο αλλοδαπών. Παρέχονται επίσης υπηρεσίες διαμεσολάβησης σε αστικές και εμπορικές
                διαφορές.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/epikoinonia"
                  className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-surface hover:opacity-90"
                >
                  Κλείστε Ραντεβού
                </Link>
                <Link
                  href="/epikoinonia"
                  className="rounded-full border border-accent px-6 py-3 text-sm font-semibold text-accent hover:bg-surface"
                >
                  Μάθετε περισσότερα
                </Link>
              </div>
            </div>
            {/* Quick-links grid (2026-12-26 request) — replaces the previous
                GeometricAccent decorative blob in this column. Two in-page
                tools (cost calculator, legal guide) built from the peer
                site's own structure but with AKP's own content/figures. The
                two practice-area cards (Αστικό, Δίκαιο Ακινήτων) were
                removed on request — the top nav already covers those. */}
            <div className="lg:col-span-5">
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <HeroQuickLink
                  href="/epikoinonia#ypologismos-kostous"
                  icon={<CalculatorIcon />}
                  title="Υπολογισμός Κόστους"
                  blurb="Δείτε ένα ενδεικτικό εύρος αμοιβής για την υπόθεσή σας."
                />
                <HeroQuickLink
                  href="/epikoinonia#nomikos-odigos"
                  icon={<GuideIcon />}
                  title="Νομικός Οδηγός"
                  blurb="Απαντήστε σε ερωτήσεις και δείτε τα επόμενα βήματα."
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="max-w-2xl">
            <h2 className="text-2xl font-extrabold text-ink sm:text-3xl">Τομείς Πρακτικής</h2>
            <p className="mt-3 text-ink-soft">
              Οι βασικοί τομείς νομικών υπηρεσιών, οργανωμένοι ώστε να βρείτε εύκολα το θέμα που σας αφορά.
            </p>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PRACTICE_CARDS.map((card) => (
              <CardLink
                key={card.href}
                href={card.href}
                title={card.title}
                blurb={card.blurb}
                eyebrow={card.eyebrow}
                featured={card.featured}
                image={card.image}
                number={card.number}
              />
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-accent-soft/50 bg-bg-alt py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-accent">Διαμεσολάβηση</p>
              <h2 className="mt-2 text-2xl font-extrabold text-ink sm:text-3xl">
                Μια ταχύτερη και πιο ανθρώπινη οδός επίλυσης διαφορών
              </h2>
              <p className="mt-4 text-ink-soft">
                Ως διαπιστευμένη διαμεσολαβήτρια, αναλαμβάνω τη διεξαγωγή διαμεσολαβήσεων σε αστικές και
                εμπορικές διαφορές. Η διαμεσολάβηση προσφέρει στα μέρη τη δυνατότητα να συζητήσουν τη διαφορά
                τους σε ένα ουδέτερο, οργανωμένο και απολύτως εμπιστευτικό πλαίσιο, με στόχο την εξεύρεση μιας
                αμοιβαία αποδεκτής λύσης. Σε αντίθεση με μια μακρά και συχνά συγκρουσιακή δικαστική διαδικασία,
                μπορεί να οδηγήσει σε ουσιαστική και ταχύτερη επίλυση, με τα ίδια τα μέρη να διατηρούν τον
                έλεγχο των αποφάσεων που τα αφορούν.
              </p>
              <Link
                href="/diamesolavisi"
                className="mt-5 inline-block text-sm font-semibold text-accent hover:underline"
              >
                Περισσότερα για τη Διαμεσολάβηση →
              </Link>
            </div>
            <ul className="space-y-4">
              {MEDIATION_POINTS.map((point) => (
                <li key={point.title} className="rounded-card border border-accent-soft/60 bg-surface p-5">
                  <h3 className="text-base font-bold text-ink">{point.title}</h3>
                  <p className="mt-1.5 text-sm text-ink-soft">{point.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:items-start">
            <div className="relative mx-auto aspect-square w-48 shrink-0 overflow-hidden rounded-full ring-4 ring-accent-soft ring-offset-4 ring-offset-bg sm:w-64 lg:mx-0 lg:w-full lg:max-w-sm">
              <Image
                src="/images/about/portrait.jpg"
                alt="Δικηγόρος · Διαμεσολαβήτρια, AKP Law"
                fill
                sizes="(min-width: 1024px) 33vw, 192px"
                className="object-cover"
                priority
              />
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-accent">Σχετικά με εμένα</p>
              <h2 className="mt-2 text-2xl font-extrabold text-ink sm:text-3xl">Η προσέγγισή μου</h2>
              <div className="prose-body mt-4 space-y-4 text-ink-soft">
                {ABOUT_PARAGRAPHS.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-14">
            <MissionVisionCards locale="el" />
          </div>
        </Container>
      </section>

      <Container className="pb-20">
        <CTASection locale="el" />
      </Container>

      <ChatWidget locale="el" appointmentHref="/epikoinonia#kleiste-rantevou" />
    </>
  );
}
