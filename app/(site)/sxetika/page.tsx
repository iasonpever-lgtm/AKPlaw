import type { Metadata } from "next";
import Container from "@/components/Container";
import PageHeader from "@/components/PageHeader";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Σχετικά",
  description:
    "Δικηγόρος Αθηνών και πιστοποιημένη διαμεσολαβήτρια (Ν.4640/2019) — σπουδές, γλώσσες εργασίας και τρόπος συνεργασίας με τους πελάτες.",
};

export default function AboutPage() {
  return (
    <Container className="py-14 sm:py-20">
      <PageHeader
        eyebrow="Σχετικά με εμένα"
        title="Η προσέγγισή μου"
        lead="Δικηγόρος Αθηνών · Διαπιστευμένη Διαμεσολαβήτρια"
      />

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.6fr]">
        <div className="aspect-[3/4] w-full rounded-card bg-bg-alt" aria-hidden="true" />

        <div className="space-y-10">
          <section>
            <h2 className="text-xl font-bold text-ink">Τίτλοι &amp; Ιδιότητα</h2>
            <ul className="mt-3 space-y-2 text-sm text-ink">
              <li>Δικηγόρος, μέλος του Δικηγορικού Συλλόγου Αθηνών</li>
              <li>Διαπιστευμένη Διαμεσολαβήτρια του Υπουργείου Δικαιοσύνης, κατ&rsquo; εφαρμογή του Ν.4640/2019</li>
              <li>Απόφοιτη της Νομικής Σχολής του Εθνικού και Καποδιστριακού Πανεπιστημίου Αθηνών</li>
              <li>[Μεταπτυχιακός τίτλος, εφόσον υπάρχει]</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink">Γλώσσες Εργασίας</h2>
            <p className="mt-3 text-sm text-ink-soft">Ελληνικά, Αγγλικά.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink">Πώς λειτουργεί η συνεργασία</h2>
            <div className="mt-3 space-y-4 text-sm text-ink-soft">
              <p>
                Η πρώτη επαφή γίνεται συνήθως με μια αρχική συνάντηση — δια ζώσης ή εξ αποστάσεως, ανάλογα με την
                προτίμησή σας — όπου συζητάμε το ζήτημά σας, σας εξηγώ τη διαδικασία που ακολουθεί η συγκεκριμένη
                υπόθεση και ό,τι χρειάζεται να γνωρίζετε για τα επόμενα βήματα.
              </p>
              <p>
                Καθ&rsquo; όλη τη διάρκεια μιας υπόθεσης, η επικοινωνία γίνεται με σαφήνεια ως προς την πορεία, τις
                επιλογές που έχετε και τι αναμένεται να συμβεί στη συνέχεια. Στόχος είναι να αισθάνεστε
                ενημερωμένοι για την υπόθεσή σας σε κάθε στάδιο, όχι μόνο στο τέλος της.
              </p>
              <p>
                Ως διαπιστευμένη διαμεσολαβήτρια, όταν μια υπόθεση προσφέρεται για διαμεσολάβηση αντί για
                δικαστική οδό, θα το συζητήσουμε ως εναλλακτική επιλογή — πάντα με δική σας απόφαση για το ποια
                οδό θα ακολουθήσετε.
              </p>
            </div>
          </section>
        </div>
      </div>

      <div className="mt-16">
        <CTASection locale="el" />
      </div>
    </Container>
  );
}
