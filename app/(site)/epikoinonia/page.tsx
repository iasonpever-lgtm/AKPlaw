import type { Metadata } from "next";
import Image from "next/image";
import Container from "@/components/Container";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import CostCalculator from "@/components/CostCalculator";
import LegalGuide from "@/components/LegalGuide";
import OfficeLocation from "@/components/OfficeLocation";
import ChatWidget from "@/components/ChatWidget";

export const metadata: Metadata = {
  title: "Επικοινωνία",
  description:
    "Λίγα λόγια για την προσέγγισή μου στη συνεργασία με τους πελάτες, και πώς να κλείσετε ραντεβού — στοιχεία επικοινωνίας, διεύθυνση γραφείου και ώρες λειτουργίας.",
};

// "Σχετικά με εμένα" merged into this page (2026-12-26 request) — a
// standalone nav item for it added no value on its own, so its content now
// sits above the contact form instead. /sxetika now just redirects here
// (see app/(site)/sxetika/page.tsx) so old links/bookmarks still land
// somewhere useful. Same change on the English site: /en/about → here's
// English counterpart, /en/contact.
//
// "Υπολογισμός Κόστους" also merged in here (2026-12-26 follow-up request) —
// previously its own page at /ypologismos-kostous, now sits between the
// About block and Κλείστε Ραντεβού. /ypologismos-kostous redirects to the
// #ypologismos-kostous anchor below (see that page's own file), and the
// homepage hero's quick-link card points straight at the same anchor.
//
// "Νομικός Οδηγός" added as a new section below Κλείστε Ραντεβού (2026-12-26
// follow-up request, inspired by a peer firm's own guide) — the homepage
// hero's "Επικοινωνία" quick-link card now points to this new
// #nomikos-odigos anchor instead.
//
// "Το γραφείο μας" (OfficeLocation) added below Νομικός Οδηγός (2026-12-26
// follow-up request) — a full-bleed address/phone/email + embedded Google
// map band, so it sits outside the page's own <Container> (full width) and
// the page return is a fragment rather than a single <Container>. This
// replaced the small aspect-video map placeholder that used to sit in the
// Κλείστε Ραντεβού sidebar card — one real map now, not two.
export default function ContactPage() {
  return (
    <>
    <Container className="py-14 sm:py-20">
      <PageHeader
        eyebrow="Σχετικά με εμένα"
        title="Η προσέγγισή μου"
        lead="Δικηγόρος Αθηνών · Διαπιστευμένη Διαμεσολαβήτρια"
      />

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.6fr]">
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-card bg-bg-alt">
          <Image
            src="/images/about/portrait.jpg"
            alt="Δικηγόρος · Διαμεσολαβήτρια, AKP Law"
            fill
            sizes="(min-width: 1024px) 30vw, 100vw"
            className="object-cover"
          />
        </div>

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

      <div id="ypologismos-kostous" className="mt-16 scroll-mt-24 border-t border-accent-soft/50 pt-16">
        <PageHeader
          eyebrow="Ψηφιακές Υπηρεσίες"
          title="Υπολογισμός Κόστους Υπόθεσης"
          lead="Επιλέξτε το είδος της υπόθεσής σας για ένα ενδεικτικό εύρος αμοιβής. Η εκτίμηση δεν αποτελεί δεσμευτική προσφορά — η τελική αμοιβή συμφωνείται μετά από σύντομη συνάντηση."
        />
        <div className="mt-10">
          <CostCalculator locale="el" />
        </div>
      </div>

      <div id="kleiste-rantevou" className="mt-16 scroll-mt-24 border-t border-accent-soft/50 pt-16">
        <PageHeader
          eyebrow="Επικοινωνία"
          title="Κλείστε Ραντεβού"
          lead="Συμπληρώστε τη φόρμα ή επικοινωνήστε απευθείας — θα σας απαντήσω το συντομότερο δυνατό."
        />

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <ContactForm />

          <div className="space-y-8">
            <div className="rounded-card border border-accent-soft/60 bg-bg-alt p-6">
              <h2 className="text-base font-bold text-ink">Στοιχεία Επικοινωνίας</h2>
              <dl className="mt-3 space-y-3 text-sm text-ink">
                <div>
                  <dt className="font-semibold text-ink-soft">Email</dt>
                  <dd>
                    <a href="mailto:info@akplegaloffice.com" className="text-accent hover:underline">
                      info@akplegaloffice.com
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink-soft">Τηλέφωνο</dt>
                  <dd>
                    <a href="tel:+306949330770" className="text-accent hover:underline">
                      +30 694 933 0770
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink-soft">Διεύθυνση Γραφείου</dt>
                  <dd>Αεροπόρων, Παλαιό Φάληρο, Αθήνα, Ελλάδα</dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink-soft">Ώρες Λειτουργίας</dt>
                  <dd>Δευτέρα–Παρασκευή, [09:00–17:00] (κατόπιν ραντεβού)</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>

      <div id="nomikos-odigos" className="mt-16 scroll-mt-24 border-t border-accent-soft/50 pt-16">
        <PageHeader
          eyebrow="Ψηφιακές Υπηρεσίες"
          title="Νομικός Οδηγός"
          lead="Επιλέξτε το θέμα σας για να δείτε τι να συζητήσετε και ποια έγγραφα να συγκεντρώσετε πριν τη συνάντηση. Δεν ζητάμε ονοματεπώνυμο ή έγγραφα — ο οδηγός δεν αποτελεί νομική συμβουλή."
        />
        <div className="mt-10">
          <LegalGuide locale="el" />
        </div>
      </div>
    </Container>

    <OfficeLocation locale="el" />
    <ChatWidget locale="el" appointmentHref="#kleiste-rantevou" />
    </>
  );
}
