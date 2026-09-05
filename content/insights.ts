// Lightweight "Νομικά Νέα" (legal-news/insights) content model — a
// nice-to-have per the brief, scaffolded here with two stub posts. Written
// under the same Article 40 constraints as the rest of the site: no
// superlatives, no case counts, no comparisons — general-information posts
// aimed at real Greek search terms, not marketing copy.
//
// Bilingual: same *En-mirror-field pattern as content/types.ts. The English
// versions are general-information translations for site-wide language
// parity — they don't target English search terms the way the Greek
// originals target Greek ones.

export type InsightPost = {
  slug: string;
  slugEn?: string;
  title: string;
  titleEn?: string;
  seoTitle?: string;
  seoTitleEn?: string;
  metaDescription: string;
  metaDescriptionEn?: string;
  publishedAt: string; // ISO date
  excerpt: string;
  excerptEn?: string;
  body: string[];
  bodyEn?: string[];
  relatedHref?: { label: string; href: string };
  relatedHrefEn?: { label: string; href: string };
};

export const insightPosts: InsightPost[] = [
  {
    slug: "diazygio-me-synainesi-pos-leitourgei",
    slugEn: "consensual-divorce-how-it-works",
    title: "Διαζύγιο με συναίνεση: πώς λειτουργεί η διαδικασία",
    titleEn: "Consensual divorce: how the process works",
    seoTitle: "Διαζύγιο με Συναίνεση — Η Διαδικασία Βήμα-Βήμα",
    seoTitleEn: "Consensual Divorce — The Process Step by Step",
    metaDescription:
      "Πώς λειτουργεί το συναινετικό διαζύγιο στην Ελλάδα: προϋποθέσεις, ο ρόλος της έγγραφης συμφωνίας για τα τέκνα, και οι δύο διαθέσιμες οδοί — συμβολαιογραφική και ψηφιακή.",
    metaDescriptionEn:
      "How consensual divorce works in Greece: requirements, the role of the written agreement on children, and the two available routes — notarial and digital.",
    publishedAt: "2026-02-10",
    excerpt:
      "Όταν οι δύο σύζυγοι συμφωνούν στη λύση του γάμου, το συναινετικό διαζύγιο είναι συνήθως η πιο απλή οδός. Δείτε πώς λειτουργεί η διαδικασία και τι χρειάζεται να έχετε έτοιμο.",
    excerptEn:
      "When both spouses agree to end the marriage, consensual divorce is usually the simplest route. Here's how the process works and what you'll need to have ready.",
    body: [
      "Το συναινετικό διαζύγιο προϋποθέτει ότι και οι δύο σύζυγοι συμφωνούν στη λύση του γάμου. Αν υπάρχουν ανήλικα τέκνα, απαιτείται επιπλέον έγγραφη συμφωνία για την επιμέλεια, την επικοινωνία και τη διατροφή τους — αυτή η συμφωνία αποτελεί προϋπόθεση για να προχωρήσει η διαδικασία.",
      "Υπάρχουν δύο βασικές οδοί: η συμβολαιογραφική, όπου η συμφωνία λύσης του γάμου συντάσσεται ενώπιον συμβολαιογράφου με τη συμπαράσταση δικηγόρων, και η πλήρως ψηφιακή διαδικασία μέσω gov.gr, διαθέσιμη σε ζευγάρια χωρίς ανήλικα τέκνα και χωρίς περιουσιακές εκκρεμότητες που χρειάζονται ρύθμιση.",
      "Και στις δύο περιπτώσεις, κάθε σύζυγος χρειάζεται τον δικό του δικηγόρο, ακόμη κι όταν η συμφωνία είναι πλήρης — ο ρόλος του δικηγόρου εδώ είναι να διασφαλίσει ότι η συμφωνία αντικατοπτρίζει σωστά τη βούληση του πελάτη και είναι νομικά πλήρης.",
      "Αν σε κάποιο σημείο δεν υπάρχει συμφωνία — για παράδειγμα στην επιμέλεια ή στην περιουσία — η υπόθεση δεν μπορεί να προχωρήσει ως συναινετική και εξετάζεται η δικαστική οδός. Το πόσο ρεαλιστικό είναι να επιτευχθεί πλήρης συμφωνία εξαρτάται από τη συγκεκριμένη κατάσταση κάθε ζευγαριού και συζητιέται στην αρχική συνάντηση.",
    ],
    bodyEn: [
      "Consensual divorce requires that both spouses agree to end the marriage. If there are minor children, a further written agreement on custody, contact, and maintenance is required — this agreement is a precondition for the process to proceed.",
      "There are two main routes: the notarial route, where the agreement to end the marriage is drawn up before a notary with lawyers assisting, and the fully digital process via gov.gr, available to couples without minor children and without outstanding property matters that need resolving.",
      "In both cases, each spouse needs their own lawyer, even when the agreement is complete — the lawyer's role here is to make sure the agreement correctly reflects the client's wishes and is legally complete.",
      "If at some point there is no agreement — for example on custody or property — the matter cannot proceed as consensual and the court route is considered instead. How realistic it is to reach full agreement depends on each couple's specific situation and is discussed at the initial meeting.",
    ],
    relatedHref: { label: "Διαζύγιο & Διάσταση", href: "/oikogeneiako-klironomiko-dikaio/diazygio-diastasi" },
    relatedHrefEn: { label: "Divorce & Separation", href: "/en/family-inheritance-law/divorce-separation" },
  },
  {
    slug: "epimeleia-teknon-ti-simainei",
    slugEn: "child-custody-what-it-means",
    title: "Επιμέλεια τέκνων: τι σημαίνει και πώς ρυθμίζεται",
    titleEn: "Child custody: what it means and how it is arranged",
    seoTitle: "Επιμέλεια Τέκνων μετά το Διαζύγιο — Βασικές Έννοιες",
    seoTitleEn: "Child Custody After Divorce — Key Concepts",
    metaDescription:
      "Τι είναι η γονική μέριμνα και η επιμέλεια, πώς διαφέρουν, και με ποιους τρόπους μπορούν να ρυθμιστούν — με συμφωνία των γονέων ή, όταν δεν υπάρχει συμφωνία, με δικαστική απόφαση.",
    metaDescriptionEn:
      "What parental responsibility and custody are, how they differ, and how they can be arranged — by agreement between parents or, absent agreement, by court decision.",
    publishedAt: "2026-01-22",
    excerpt:
      "Η γονική μέριμνα και η επιμέλεια είναι δύο ξεχωριστές έννοιες που συχνά συγχέονται. Δείτε τη διαφορά τους και τους τρόπους με τους οποίους ρυθμίζονται μετά από χωρισμό ή διαζύγιο.",
    excerptEn:
      "Parental responsibility and custody are two distinct concepts that are often confused. Here's the difference between them and how they are arranged after a separation or divorce.",
    body: [
      "Η γονική μέριμνα περιλαμβάνει το σύνολο των δικαιωμάτων και υποχρεώσεων των γονέων απέναντι στο τέκνο — την επιμέλεια του προσώπου του, τη διοίκηση της περιουσίας του και την εκπροσώπησή του. Μετά τον χωρισμό ή το διαζύγιο, ο κανόνας είναι η γονική μέριμνα να ασκείται από κοινού και από τους δύο γονείς, εκτός αν κάτι τέτοιο δεν εξυπηρετεί το συμφέρον του τέκνου.",
      "Η επιμέλεια αφορά ειδικότερα την καθημερινή φροντίδα και ανατροφή του τέκνου — πού θα διαμένει κυρίως, ποιος αποφασίζει για τα καθημερινά ζητήματα. Μπορεί να ασκείται από κοινού ή, σε ορισμένες περιπτώσεις, να ανατεθεί κατά κύριο λόγο σε έναν γονέα, με τον άλλον να διατηρεί δικαίωμα επικοινωνίας και συμμετοχή στις σημαντικές αποφάσεις.",
      "Ο πρώτος και προτιμότερος τρόπος ρύθμισης είναι η συμφωνία των γονέων, η οποία καταγράφεται εγγράφως — είτε στο πλαίσιο συναινετικού διαζυγίου, είτε ανεξάρτητα. Όταν δεν υπάρχει συμφωνία, οποιοσδήποτε γονέας μπορεί να ζητήσει από το δικαστήριο να ρυθμίσει το ζήτημα, το οποίο αποφασίζει πάντα με γνώμονα το βέλτιστο συμφέρον του τέκνου.",
      "Μια ρύθμιση επιμέλειας δεν είναι απαραίτητα οριστική — αν οι συνθήκες αλλάξουν ουσιωδώς, μπορεί να ζητηθεί εκ νέου ρύθμιση, είτε με συμφωνία είτε δικαστικά.",
    ],
    bodyEn: [
      "Parental responsibility covers the full set of rights and duties parents have toward a child — custody of the child's person, managing their property, and representing them. After a separation or divorce, the rule is that parental responsibility is exercised jointly by both parents, unless that would not serve the child's best interests.",
      "Custody deals specifically with the child's day-to-day care and upbringing — where they mainly live, who decides on everyday matters. It can be exercised jointly or, in some cases, entrusted mainly to one parent, with the other retaining the right to contact and to participate in major decisions.",
      "The first and preferred way to arrange this is by agreement between the parents, recorded in writing — either as part of a consensual divorce or independently. Where there is no agreement, either parent can ask the court to decide the matter, which it always does with the child's best interests as the guiding principle.",
      "A custody arrangement is not necessarily final — if circumstances change materially, a new arrangement can be sought, either by agreement or through the courts.",
    ],
    relatedHref: { label: "Επιμέλεια & Επικοινωνία Τέκνων", href: "/oikogeneiako-klironomiko-dikaio/epimeleia-epikoinonia-teknon" },
    relatedHrefEn: { label: "Child Custody & Contact", href: "/en/family-inheritance-law/child-custody-contact" },
  },
];

export function getInsightPost(slug: string) {
  return insightPosts.find((p) => p.slug === slug);
}

export function getInsightPostByEnSlug(slugEn: string) {
  return insightPosts.find((p) => p.slugEn === slugEn);
}
