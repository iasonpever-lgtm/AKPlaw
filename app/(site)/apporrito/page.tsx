import type { Metadata } from "next";
import Container from "@/components/Container";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Πολιτική Απορρήτου",
  description: "Πολιτική απορρήτου και προστασίας προσωπικών δεδομένων (GDPR) του ιστότοπου.",
};

export default function PrivacyPage() {
  return (
    <Container className="py-14 sm:py-20">
      <PageHeader eyebrow="Νομικά" title="Πολιτική Απορρήτου" />

      <div className="prose-body mt-8 max-w-3xl space-y-6 text-sm text-ink-soft">
        <section>
          <h2 className="text-base font-bold text-ink">Υπεύθυνος Επεξεργασίας</h2>
          <p className="mt-2">
            Υπεύθυνος επεξεργασίας των προσωπικών δεδομένων που συλλέγονται μέσω αυτού του ιστότοπου είναι η Άννα
            Κουρουπάκη-Πεβερετού, δικηγόρος, [τοποθετήστε πλήρη στοιχεία / ΑΦΜ / έδρα].
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-ink">Ποια δεδομένα συλλέγονται</h2>
          <p className="mt-2">
            Μέσω της φόρμας επικοινωνίας συλλέγονται τα στοιχεία που δηλώνετε οικειοθελώς: ονοματεπώνυμο, email,
            τηλέφωνο (προαιρετικό) και η περιγραφή του ζητήματός σας.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-ink">Σκοπός επεξεργασίας</h2>
          <p className="mt-2">
            Τα δεδομένα αυτά χρησιμοποιούνται αποκλειστικά για να επικοινωνήσουμε μαζί σας σχετικά με το αίτημά
            σας για ραντεβού ή νομική συνδρομή, και δεν διαβιβάζονται σε τρίτους, πέραν όσων τυχόν απαιτούνται
            από τον νόμο.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-ink">Τα δικαιώματά σας</h2>
          <p className="mt-2">
            Έχετε δικαίωμα πρόσβασης, διόρθωσης, διαγραφής και περιορισμού της επεξεργασίας των δεδομένων σας,
            σύμφωνα με τον Γενικό Κανονισμό Προστασίας Δεδομένων (ΓΚΠΔ/GDPR). Για την άσκηση των δικαιωμάτων σας,
            επικοινωνήστε στο{" "}
            <a href="mailto:info@akplegaloffice.com" className="text-accent hover:underline">
              info@akplegaloffice.com
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-ink">Cookies &amp; Ανάλυση Επισκεψιμότητας</h2>
          <p className="mt-2">
            Ο ιστότοπος δεν χρησιμοποιεί, προς το παρόν, εργαλεία ανάλυσης επισκεψιμότητας (π.χ. Google Analytics)
            πέραν των απολύτως απαραίτητων τεχνικών cookies για τη λειτουργία του (όπως η αποθήκευση της
            προτίμησης θέματος εμφάνισης). [Θέση για μελλοντική ενημέρωση, εφόσον προστεθεί εργαλείο ανάλυσης.]
          </p>
        </section>

        <p className="pt-2 text-xs">Τελευταία ενημέρωση: [ημερομηνία].</p>
      </div>
    </Container>
  );
}
