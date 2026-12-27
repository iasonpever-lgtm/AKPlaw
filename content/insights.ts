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
  /** Optional card/hero photo, e.g. "/images/practice/company-formation.jpg". */
  image?: string;
  /** Practice-area label shown on the card byline, e.g. "Οικογενειακό Δίκαιο". */
  category: string;
  categoryEn?: string;
  /** Short keyword list, rendered as "#hashtag" pills on the card. */
  tags: string[];
  tagsEn?: string[];
  relatedHref?: { label: string; href: string };
  relatedHrefEn?: { label: string; href: string };
};

const WORDS_PER_MINUTE = 200;

/** Estimated reading time in whole minutes (minimum 1), from the post body. */
export function getReadingTimeMinutes(post: InsightPost, locale: "el" | "en" = "el") {
  const body = locale === "en" ? post.bodyEn ?? post.body : post.body;
  const wordCount = body.join(" ").trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(wordCount / WORDS_PER_MINUTE));
}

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
    image: "/images/insights/consensual-divorce-agreement.png",
    category: "Οικογενειακό Δίκαιο",
    categoryEn: "Family Law",
    tags: ["Διαζύγιο", "Συναινετικό Διαζύγιο", "Οικογενειακό Δίκαιο"],
    tagsEn: ["Divorce", "Consensual Divorce", "Family Law"],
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
    image: "/images/insights/child-custody-illustration.png",
    category: "Οικογενειακό Δίκαιο",
    categoryEn: "Family Law",
    tags: ["Επιμέλεια Τέκνων", "Γονική Μέριμνα", "Οικογενειακό Δίκαιο"],
    tagsEn: ["Child Custody", "Parental Responsibility", "Family Law"],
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
  {
    slug: "astiki-etaireia-systasi-leitourgia-efthini-etairon",
    slugEn: "civil-partnership-formation-operation-liability",
    title: "Τι Είναι η Αστική Εταιρεία: Σύσταση, Λειτουργία και Ευθύνη των Εταίρων",
    titleEn: "What Is a Civil Partnership: Formation, Operation and Partner Liability",
    seoTitle: "Αστική Εταιρεία: Σύσταση, Λειτουργία & Ευθύνη Εταίρων | Άρθρα 741-784 ΑΚ",
    seoTitleEn: "Civil Partnership: Formation, Operation & Partner Liability | Greek Law",
    metaDescription:
      "Τι είναι η αστική εταιρεία, πώς συστήνεται, πότε αποκτά νομική προσωπικότητα μέσω Γ.Ε.ΜΗ. και πώς ευθύνονται οι εταίροι για τα χρέη της — με βάση τα άρθρα 741-784 του Αστικού Κώδικα.",
    metaDescriptionEn:
      "What a civil partnership is, how it is formed, when it acquires legal personality through GEMI, and how partners are liable for its debts — based on Articles 741-784 of the Greek Civil Code.",
    publishedAt: "2026-12-27",
    image: "/images/insights/civil-partnership-formation.png",
    category: "Εταιρικό Δίκαιο",
    categoryEn: "Corporate Law",
    tags: ["Αστική Εταιρεία", "Σύσταση Εταιρείας", "Εταιρικό Δίκαιο"],
    tagsEn: ["Civil Partnership", "Company Formation", "Corporate Law"],
    excerpt:
      "Η αστική εταιρεία είναι η πιο ευέλικτη μορφή συνεργασίας στο ελληνικό δίκαιο — αλλά η ευθύνη των εταίρων αλλάζει ριζικά ανάλογα με το αν η εταιρεία αποκτήσει νομική προσωπικότητα. Δείτε τι προβλέπει ο Αστικός Κώδικας.",
    excerptEn:
      "A civil partnership is the most flexible form of collaboration under Greek law — but partner liability changes radically depending on whether it acquires legal personality. Here's what the Civil Code provides.",
    body: [
      "Η αστική εταιρεία αποτελεί τη βασική, πιο ευέλικτη μορφή εταιρικής συνεργασίας στο ελληνικό δίκαιο, ρυθμισμένη από τα άρθρα 741 έως 784 του Αστικού Κώδικα. Πρόκειται για σύμβαση με την οποία δύο ή περισσότερα πρόσωπα αναλαμβάνουν να επιδιώξουν από κοινού έναν κοινό σκοπό, οικονομικό ή όχι, με αμοιβαίες εισφορές. Σε αντίθεση με τις εμπορικές εταιρείες (ΟΕ, ΕΕ, ΙΚΕ, ΑΕ), η αστική εταιρεία δεν ασκεί κατ' ανάγκη εμπορική δραστηριότητα και χρησιμοποιείται συχνά από ελεύθερους επαγγελματίες, όπως δικηγόρους ή μηχανικούς, που συνεργάζονται υπό κοινή στέγη.",
      "Η σύσταση αστικής εταιρείας δεν απαιτεί, καταρχήν, ιδιαίτερο τύπο — μπορεί να προκύψει ακόμη και από την πρακτική συμπεριφορά των μερών. Στην πράξη, όμως, συντάσσεται σχεδόν πάντα έγγραφο καταστατικό, το οποίο καθορίζει την επωνυμία, την έδρα, τον σκοπό, τη διάρκεια, τις εισφορές κάθε εταίρου και τον τρόπο διαχείρισης. Αν η εταιρεία επιδιώκει οικονομικό σκοπό και το καταστατικό καταχωριστεί στο Γενικό Εμπορικό Μητρώο (Γ.Ε.ΜΗ.), αποκτά νομική προσωπικότητα (άρθρο 784 ΑΚ) — ένα βήμα που αλλάζει ουσιωδώς το καθεστώς ευθύνης των εταίρων, όπως εξηγείται παρακάτω.",
      "Δεν προβλέπεται ελάχιστο κεφάλαιο για την αστική εταιρεία. Η εισφορά κάθε εταίρου μπορεί να συνίσταται σε χρήμα, σε περιουσιακά στοιχεία, στην παραχώρηση της χρήσης ενός πράγματος ή ακόμη και σε προσωπική εργασία. Το ποσοστό συμμετοχής στα κέρδη και τις ζημίες προσδιορίζεται στο καταστατικό· αν δεν υπάρχει ρητή συμφωνία, τεκμαίρεται ότι τα μερίδια είναι ίσα, ανεξαρτήτως της αξίας της κάθε εισφοράς.",
      "Όσον αφορά τη διαχείριση, ο βασικός κανόνας του Αστικού Κώδικα (άρθρα 748 επ.) είναι ότι όλοι οι εταίροι διαχειρίζονται από κοινού τις υποθέσεις της εταιρείας, με ομοφωνία για κάθε πράξη. Το καταστατικό μπορεί ωστόσο να αναθέσει τη διαχείριση σε έναν ή περισσότερους εταίρους, να προβλέψει απόφαση κατά πλειοψηφία ή να θέσει όρους έγκρισης για ορισμένες πράξεις. Κάθε εταίρος διατηρεί πάντως δικαίωμα ενημέρωσης και ελέγχου των βιβλίων της εταιρείας — δικαίωμα που δεν μπορεί να αποκλειστεί με αντίθετη συμφωνία.",
      "Το σημείο που απαιτεί ιδιαίτερη προσοχή είναι η ευθύνη των εταίρων για τα χρέη της εταιρείας, η οποία διαφέρει ανάλογα με το αν η εταιρεία έχει αποκτήσει νομική προσωπικότητα. Όσο δεν την έχει αποκτήσει, κάθε εταίρος ευθύνεται προσωπικά απέναντι στους τρίτους δανειστές, κατ' αναλογία του μεριδίου συμμετοχής του (άρθρο 759 ΑΚ). Από τη στιγμή όμως που η εταιρεία αποκτά νομική προσωπικότητα μέσω καταχώρισης στο Γ.Ε.ΜΗ., εφαρμόζονται αναλογικά οι διατάξεις για την ομόρρυθμη εταιρεία (άρθρο 784 ΑΚ σε συνδυασμό με τα άρθρα 249 και 270 του Ν.4072/2012): η ευθύνη των εταίρων γίνεται απεριόριστη και εις ολόκληρον, πέραν της ευθύνης της ίδιας της εταιρείας ως αυτοτελούς νομικού προσώπου. Η επιλογή απόκτησης ή μη νομικής προσωπικότητας είναι, συνεπώς, μια απόφαση με ουσιαστικές συνέπειες που αξίζει να σταθμίζεται εκ των προτέρων.",
      "Η αστική εταιρεία λύεται με τη λήξη του συμφωνηθέντος χρόνου διάρκειάς της, με την επίτευξη ή την οριστική αδυναμία επίτευξης του σκοπού της, καθώς και σε περιπτώσεις όπως ο θάνατος, η πτώχευση ή η θέση σε δικαστική συμπαράσταση ενός εταίρου — εκτός αν έχει προβλεφθεί διαφορετικά στο καταστατικό, οπότε η εταιρεία μπορεί να συνεχίσει με τους υπόλοιπους εταίρους ή τους κληρονόμους. Προβλέπεται επίσης δυνατότητα καταγγελίας για σπουδαίο λόγο, ακόμη και πριν τη λήξη της συμφωνημένης διάρκειας. Μετά τη λύση ακολουθεί η εκκαθάριση, κατά την οποία εξοφλούνται πρώτα οι υποχρεώσεις προς τρίτους, επιστρέφονται οι εισφορές στους εταίρους και τυχόν πλεόνασμα διανέμεται ανάλογα με το ποσοστό συμμετοχής στα κέρδη.",
      "Η επιλογή της αστικής εταιρείας έναντι μιας εμπορικής εταιρικής μορφής εξαρτάται από τον σκοπό της συνεργασίας, τον αριθμό και το προφίλ των εταίρων, καθώς και από το πόσο σημαντική είναι η περιορισμένη ευθύνη για τη συγκεκριμένη δραστηριότητα. Η σύνταξη ενός σαφούς καταστατικού εξαρχής — με ρητές προβλέψεις για τη διαχείριση, την είσοδο ή αποχώρηση εταίρων και τη διανομή κερδών — αποτρέπει πολλές από τις διαφορές που προκύπτουν αργότερα μεταξύ συνεργατών.",
    ],
    bodyEn: [
      "A civil partnership is the basic, most flexible form of partnership under Greek law, governed by Articles 741 to 784 of the Civil Code. It is a contract by which two or more persons undertake to jointly pursue a common purpose, whether economic or not, through mutual contributions. Unlike commercial companies (general and limited partnerships, private companies, or societes anonymes), a civil partnership does not necessarily carry out commercial activity, and is often used by professionals such as lawyers or engineers who practise together under one roof.",
      "Forming a civil partnership does not, in principle, require any particular form — it can even arise from the parties' conduct. In practice, however, a written agreement is almost always drawn up, setting out the name, seat, purpose, duration, each partner's contribution, and how the partnership is managed. If the partnership pursues an economic purpose and the agreement is registered with the General Commercial Registry (GEMI), it acquires legal personality (Article 784 of the Civil Code) — a step that materially changes the partners' liability, as explained below.",
      "There is no minimum capital requirement for a civil partnership. A partner's contribution can take the form of money, assets, the use of property, or even personal work. Each partner's share of profits and losses is set out in the agreement; absent an express agreement, shares are presumed equal, regardless of the value of each contribution.",
      "As for management, the Civil Code's default rule (Articles 748 et seq.) is that all partners jointly manage the partnership's affairs, with unanimous consent required for each act. The agreement can, however, assign management to one or more partners, provide for majority decisions, or set approval requirements for certain acts. Every partner nonetheless retains the right to information and to inspect the partnership's books — a right that cannot be excluded by agreement.",
      "The point that calls for particular attention is partners' liability for the partnership's debts, which differs depending on whether the partnership has acquired legal personality. As long as it has not, each partner is personally liable to third-party creditors in proportion to their share (Article 759 of the Civil Code). Once the partnership acquires legal personality through GEMI registration, however, the provisions on general partnerships apply by analogy (Article 784 of the Civil Code together with Articles 249 and 270 of Law 4072/2012): the partners' liability becomes unlimited and joint and several, in addition to the liability of the partnership itself as a separate legal person. Whether or not to acquire legal personality is, therefore, a decision with substantive consequences worth weighing in advance.",
      "A civil partnership is dissolved on the expiry of its agreed term, on achieving or on the definitive impossibility of achieving its purpose, and in cases such as the death, bankruptcy, or placement under judicial assistance of a partner — unless the agreement provides otherwise, in which case the partnership may continue with the remaining partners or their heirs. Termination for good cause is also available, even before the agreed term expires. Dissolution is followed by liquidation, during which obligations to third parties are settled first, contributions are returned to the partners, and any surplus is distributed according to each partner's share of profits.",
      "Choosing a civil partnership over a commercial company form depends on the purpose of the collaboration, the number and profile of the partners, and how important limited liability is for the activity in question. Drafting a clear agreement from the outset — with explicit provisions on management, partners joining or leaving, and profit distribution — prevents many of the disputes that later arise between collaborators.",
    ],
    relatedHref: { label: "Σύσταση & Λειτουργία Εταιρειών", href: "/etairiko-emporiko-dikaio/sistasi-leitourgia-etairion" },
    relatedHrefEn: { label: "Company Formation & Operation", href: "/en/corporate-commercial-law/company-formation-operation" },
  },
];

export function getInsightPost(slug: string) {
  return insightPosts.find((p) => p.slug === slug);
}

export function getInsightPostByEnSlug(slugEn: string) {
  return insightPosts.find((p) => p.slugEn === slugEn);
}
