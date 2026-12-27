// Mediation content lives separately from the ServiceItem/litigation-tag model
// used by the practice-area pillars. As a mediator, the lawyer is neutral —
// not an advocate for either side — so this copy is deliberately written in a
// warmer, process-first register, per the brief's requirement that Mediation
// read and feel distinct from the rest of the site.
//
// 2026-09 review: trimmed to 2 sub-pages, process first, then a single
// combined "Civil & Commercial Disputes" page (the former separate civil /
// commercial pages are merged; family mediation is no longer a sub-page).
//
// Scope note: mediation is offered here only for civil and general
// commercial disputes. Banking, financial-services and debt/NPL-related
// disputes are a deliberate, permanent scope limit — do not add examples,
// FAQ entries, or "coming soon" language suggesting otherwise.

export type MediationSubPage = {
  slug: string;
  slugEn?: string;
  title: string;
  titleEn?: string;
  seoTitle?: string;
  seoTitleEn?: string;
  metaDescription: string;
  metaDescriptionEn?: string;
  cardBlurb: string;
  cardBlurbEn?: string;
  /** Card image path (e.g. "/images/practice/mediation-process.jpg"). Same photo for both locales. */
  image?: string;
  intro: string[];
  introEn?: string[];
  /** Heading for the bulleted list block (defaults differ per page). */
  listTitle: string;
  listTitleEn: string;
  whatCanBeMediated: string[];
  whatCanBeMediatedEn?: string[];
  howItWorks: { title: string; body: string }[];
  howItWorksEn?: { title: string; body: string }[];
};

export const mediationIntro: string[] = [
  "Ως διαπιστευμένη διαμεσολαβήτρια του Υπουργείου Δικαιοσύνης (Ν.4640/2019), αναλαμβάνω τη διεξαγωγή διαμεσολαβήσεων σε αστικές και εμπορικές διαφορές. Η διαμεσολάβηση είναι μια διαφορετική διαδικασία από την εκπροσώπηση: η διαμεσολαβήτρια δεν εκπροσωπεί καμία πλευρά, δεν κρίνει ποιος έχει δίκιο και δεν εκδίδει απόφαση. Βοηθά τα μέρη να συνομιλήσουν δομημένα, ώστε να καταλήξουν τα ίδια σε μια αμοιβαία αποδεκτή λύση.",
  "Για πολλές διαφορές — ιδίως όταν τα μέρη θα συνεχίσουν να έχουν σχέση μεταξύ τους — η διαμεσολάβηση προσφέρει έναν πιο σύντομο και λιγότερο αντιπαραθετικό δρόμο προς τη λύση, σε σύγκριση με μια πλήρη δικαστική διαδικασία.",
];

export const mediationIntroEn: string[] = [
  "As an accredited mediator of the Ministry of Justice (Law 4640/2019), I conduct mediations in civil and commercial disputes. Mediation is a different process from legal representation: the mediator does not represent either side, does not decide who is right, and does not issue a ruling. They help the parties talk through the issue in a structured way, so they can reach a mutually acceptable solution themselves.",
  "For many disputes — especially where the parties will continue to have a relationship — mediation offers a shorter and less adversarial path to a solution than a full court process.",
];

const HOW_IT_WORKS_EL = [
  {
    title: "Αρχική ενημερωτική συνάντηση",
    body: "Και τα δύο μέρη ενημερώνονται για το πώς λειτουργεί η διαδικασία, τον ρόλο της διαμεσολαβήτριας και τις βασικές αρχές (εμπιστευτικότητα, οικειοθελής συμμετοχή), ώστε να αποφασίσουν ελεύθερα αν θέλουν να προχωρήσουν.",
  },
  {
    title: "Συνεδρίες διαμεσολάβησης",
    body: "Οι συνεδρίες γίνονται με τη συμμετοχή και των δύο πλευρών, συχνά και με τους δικηγόρους τους παρόντες όποτε αυτό βοηθά. Η διαμεσολαβήτρια διευκολύνει τον διάλογο χωρίς να προτείνει ποια πλευρά έχει δίκιο.",
  },
  {
    title: "Κατάληξη σε συμφωνία",
    body: "Αν τα μέρη καταλήξουν σε συμφωνία, αυτή καταγράφεται και μπορεί να αποκτήσει εκτελεστό τίτλο. Αν δεν καταλήξουν, παραμένουν ελεύθερα να προσφύγουν στη δικαστική οδό — η προσπάθεια διαμεσολάβησης δεν στερεί κανένα δικαίωμα.",
  },
];

const HOW_IT_WORKS_EN = [
  {
    title: "Initial information session",
    body: "Both parties are informed about how the process works, the mediator's role, and the basic principles (confidentiality, voluntary participation), so they can decide freely whether to go ahead.",
  },
  {
    title: "Mediation sessions",
    body: "Sessions take place with both sides participating, often with their lawyers present whenever that helps. The mediator facilitates the dialogue without suggesting which side is right.",
  },
  {
    title: "Reaching an agreement",
    body: "If the parties reach an agreement, it is recorded and can be given enforceable status. If they do not, they remain free to pursue the court route — attempting mediation does not forfeit any right.",
  },
];

export const mediationSubPages: MediationSubPage[] = [
  {
    slug: "i-diadikasia-diamesolavisis",
    slugEn: "mediation-process",
    title: "Η Διαδικασία της Διαμεσολάβησης",
    titleEn: "The Mediation Process",
    seoTitle: "Η Διαδικασία της Διαμεσολάβησης — Στάδια & Βασικές Αρχές",
    seoTitleEn: "The Mediation Process — Stages & Core Principles",
    metaDescription:
      "Πώς εξελίσσεται μια διαμεσολάβηση: από την αρχική ενημερωτική συνάντηση, στις συνεδρίες, έως την κατάληξη σε συμφωνία. Βασικές αρχές: ουδετερότητα, εμπιστευτικότητα, οικειοθελής συμμετοχή.",
    metaDescriptionEn:
      "How a mediation unfolds: from the initial information session, through the sessions, to reaching an agreement. Core principles: neutrality, confidentiality, voluntary participation.",
    cardBlurb: "Τα στάδια μιας διαμεσολάβησης και οι αρχές που τη διέπουν.",
    cardBlurbEn: "The stages of a mediation and the principles that govern it.",
    image: "/images/practice/mediation-process.jpg",
    intro: [
      "Η διαμεσολάβηση είναι μια οργανωμένη διαδικασία με σαφή στάδια. Δεν αντικαθιστά τη δικαστική προστασία, αλλά προσφέρει στα μέρη τη δυνατότητα να αναζητήσουν μια λύση με δικούς τους όρους, πριν ή παράλληλα με μια δικαστική διαδικασία.",
    ],
    introEn: [
      "Mediation is a structured process with clear stages. It does not replace judicial protection, but it gives the parties the opportunity to look for a solution on their own terms, before or alongside a court process.",
    ],
    listTitle: "Βασικές αρχές",
    listTitleEn: "Core principles",
    whatCanBeMediated: [
      "Ουδετερότητα: η διαμεσολαβήτρια δεν εκπροσωπεί ούτε ευνοεί καμία πλευρά",
      "Εμπιστευτικότητα: όσα ειπωθούν στη διαδικασία δεν χρησιμοποιούνται εκτός αυτής",
      "Οικειοθελής συμμετοχή: κάθε μέρος μπορεί να αποχωρήσει οποιαδήποτε στιγμή",
      "Ελεύθερη πρόσβαση στη δικαιοσύνη: η διαμεσολάβηση δεν στερεί το δικαίωμα προσφυγής στο δικαστήριο",
    ],
    whatCanBeMediatedEn: [
      "Neutrality: the mediator neither represents nor favours either side",
      "Confidentiality: what is said in the process is not used outside it",
      "Voluntary participation: either party can withdraw at any time",
      "Free access to justice: mediation does not forfeit the right to go to court",
    ],
    howItWorks: HOW_IT_WORKS_EL,
    howItWorksEn: HOW_IT_WORKS_EN,
  },
  {
    slug: "astikes-emporikes-diafores",
    slugEn: "civil-commercial-disputes",
    title: "Αστικές & Εμπορικές Διαφορές",
    titleEn: "Civil & Commercial Disputes",
    seoTitle: "Διαμεσολάβηση σε Αστικές & Εμπορικές Διαφορές",
    seoTitleEn: "Mediation for Civil & Commercial Disputes",
    metaDescription:
      "Διαμεσολάβηση σε διαφορές από συμβάσεις και πληρωμές, γειτονικές σχέσεις και σχέσεις μεταξύ συνιδιοκτητών σε πολυκατοικία — μια εναλλακτική οδός στη δικαστική διαδικασία.",
    metaDescriptionEn:
      "Mediation for disputes over contracts and payments, neighbour relations, and disputes among condominium co-owners — an alternative to litigation.",
    cardBlurb: "Διαφορές από συμβάσεις, πληρωμές, γειτονικές σχέσεις και πολυκατοικίες.",
    cardBlurbEn: "Disputes over contracts, payments, neighbours and condominiums.",
    image: "/images/practice/civil-commercial-disputes-mediation.jpg",
    intro: [
      "Πολλές διαφορές μεταξύ επιχειρήσεων, συνεργατών ή γειτόνων δεν χρειάζεται να καταλήξουν σε πολυετή δικαστική αντιδικία. Η διαμεσολάβηση προσφέρει έναν χώρο όπου τα μέρη μπορούν να συζητήσουν το πρόβλημα με τη βοήθεια ενός ουδέτερου τρίτου και να αναζητήσουν μια λύση που εξυπηρετεί και τις δύο πλευρές, ιδίως όταν υπάρχει συμφέρον να διατηρηθεί η μεταξύ τους σχέση.",
    ],
    introEn: [
      "Many disputes between businesses, business partners or neighbours don't need to end up in years of litigation. Mediation offers a space where the parties can discuss the problem with the help of a neutral third party and look for a solution that works for both sides — particularly where there is an interest in preserving the relationship between them.",
    ],
    listTitle: "Τι μπορεί να διαμεσολαβηθεί",
    listTitleEn: "What can be mediated",
    whatCanBeMediated: [
      "Διαφορές από εμπορικές συμβάσεις και καθυστερημένες πληρωμές",
      "Αστικές διαφορές μεταξύ ιδιωτών από συμβάσεις ή αδικοπραξίες",
      "Διαφορές μεταξύ γειτόνων",
      "Διαφορές μεταξύ συνιδιοκτητών σε πολυκατοικία (κοινόχρηστα, χρήση κοινόχρηστων χώρων)",
    ],
    whatCanBeMediatedEn: [
      "Disputes arising from commercial contracts and late payments",
      "Civil disputes between private parties arising from contracts or torts",
      "Disputes between neighbours",
      "Disputes among condominium co-owners (common expenses, use of shared areas)",
    ],
    howItWorks: HOW_IT_WORKS_EL,
    howItWorksEn: HOW_IT_WORKS_EN,
  },
];
