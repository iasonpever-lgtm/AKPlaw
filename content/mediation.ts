// Mediation content lives separately from the ServiceItem/litigation-tag model
// used by the four advocacy pillars. As a mediator, the lawyer is neutral —
// not an advocate for either side — so this copy is deliberately written in a
// warmer, process-first register ("a way to resolve this together" rather
// than "we will fight for you"), per the brief's requirement that Mediation
// read and feel distinct from the rest of the site.
//
// Scope note: mediation is offered here only for family and general
// commercial/civil disputes. Banking, financial-services and debt/NPL-related
// disputes are a deliberate, permanent scope limit — do not add examples,
// FAQ entries, or "coming soon" language suggesting otherwise anywhere in
// this file or the pages that render it.
//
// Bilingual: same *En-mirror-field pattern as content/types.ts.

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
  intro: string[];
  introEn?: string[];
  whatCanBeMediated: string[];
  whatCanBeMediatedEn?: string[];
  howItWorks: { title: string; body: string }[];
  howItWorksEn?: { title: string; body: string }[];
};

export const mediationIntro: string[] = [
  "Η Άννα Κουρουπάκη-Πεβερετού είναι πιστοποιημένη διαμεσολαβήτρια (Ν.4640/2019). Η διαμεσολάβηση είναι μια διαφορετική διαδικασία από την εκπροσώπηση: ο διαμεσολαβητής δεν εκπροσωπεί καμία πλευρά, δεν κρίνει ποιος έχει δίκιο, και δεν εκδίδει απόφαση. Βοηθά τα δύο μέρη να συνομιλήσουν δομημένα, ώστε να καταλήξουν οι ίδιοι σε μια λύση που τους καλύπτει και τους δύο.",
  "Για πολλές διαφορές, ιδίως όταν τα μέρη θα συνεχίσουν να έχουν σχέση μεταξύ τους — γονείς μετά από χωρισμό, γείτονες, συνέταιροι — η διαμεσολάβηση προσφέρει έναν πιο σύντομο και λιγότερο αντιπαραθετικό δρόμο προς τη λύση, σε σύγκριση με μια πλήρη δικαστική διαδικασία.",
];

export const mediationIntroEn: string[] = [
  "Anna Kouroupaki-Peveretou is a certified mediator (Law 4640/2019). Mediation is a different process from legal representation: the mediator does not represent either side, does not decide who is right, and does not issue a ruling. They help both parties talk through the issue in a structured way, so they can reach a solution themselves that works for both of them.",
  "For many disputes — especially where the parties will continue to have a relationship, such as parents after a separation, neighbours, or business partners — mediation offers a shorter and less adversarial path to a solution than a full court process.",
];

export const mediationSubPages: MediationSubPage[] = [
  {
    slug: "oikogeneiaki-diamesolavisi",
    slugEn: "family-mediation",
    title: "Οικογενειακή Διαμεσολάβηση",
    titleEn: "Family Mediation",
    seoTitle: "Οικογενειακή Διαμεσολάβηση — Διαζύγιο, Επιμέλεια, Διατροφή",
    seoTitleEn: "Family Mediation — Divorce, Custody, Maintenance",
    metaDescription:
      "Οικογενειακή διαμεσολάβηση για γονεϊκό σχέδιο, επιμέλεια και επικοινωνία με τέκνα, και οικονομικούς όρους διαζυγίου — μια πιο ήπια οδός επίλυσης, με τη διαμεσολαβήτρια σε ρόλο ουδέτερο.",
    metaDescriptionEn:
      "Family mediation for parenting plans, child custody and contact, and the financial terms of divorce — a gentler route to resolution, with the mediator in a neutral role.",
    cardBlurb: "Μια πιο ήπια οδός για γονεϊκό σχέδιο και οικονομικούς όρους χωρισμού.",
    cardBlurbEn: "A gentler route to a parenting plan and the financial terms of a separation.",
    intro: [
      "Ένας χωρισμός φέρνει συνήθως πολλές αποφάσεις που πρέπει να παρθούν μαζί — πού θα μένουν τα παιδιά, πώς θα κατανέμεται ο χρόνος επικοινωνίας, πώς θα μοιραστούν τα οικονομικά βάρη. Η οικογενειακή διαμεσολάβηση δίνει χώρο και δομή ώστε οι δύο πλευρές να συζητήσουν αυτά τα ζητήματα με τους δικούς τους όρους, αντί να τα αναθέσουν εξ ολοκλήρου σε μια δικαστική διαδικασία.",
      "Είναι ιδιαίτερα χρήσιμη όταν υπάρχουν ανήλικα τέκνα, καθώς μια συμφωνία που έχουν διαμορφώσει οι ίδιοι οι γονείς συνήθως λειτουργεί καλύτερα στην καθημερινότητα από μια λύση που επιβάλλεται εξωτερικά.",
    ],
    introEn: [
      "A separation usually brings many decisions that need to be made together — where the children will live, how contact time will be shared, how financial responsibilities will be divided. Family mediation gives both sides space and structure to work through these questions on their own terms, rather than handing them entirely to a court process.",
      "It's especially useful where there are minor children, since an agreement the parents have shaped themselves usually works better day-to-day than a solution imposed from outside.",
    ],
    whatCanBeMediated: [
      "Γονεϊκό σχέδιο: κατοικία των τέκνων, χρόνος επικοινωνίας, από κοινού αποφάσεις",
      "Οικονομικοί όροι διαζυγίου: διατροφή τέκνων και συζύγου, κατανομή περιουσιακών στοιχείων",
      "Ζητήματα που προκύπτουν μετά τον χωρισμό, όταν οι συνθήκες αλλάζουν",
    ],
    whatCanBeMediatedEn: [
      "Parenting plan: where the children live, contact time, joint decisions",
      "Financial terms of divorce: child and spousal maintenance, division of assets",
      "Matters that arise after separation, when circumstances change",
    ],
    howItWorks: [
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
    ],
    howItWorksEn: [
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
    ],
  },
  {
    slug: "emporiki-astiki-diamesolavisi",
    slugEn: "commercial-civil-mediation",
    title: "Εμπορική & Αστική Διαμεσολάβηση",
    titleEn: "Commercial & Civil Mediation",
    seoTitle: "Διαμεσολάβηση σε Εμπορικές, Αστικές & Γειτονικές Διαφορές",
    seoTitleEn: "Mediation for Commercial, Civil & Neighbour Disputes",
    metaDescription:
      "Διαμεσολάβηση σε διαφορές από συμβάσεις και πληρωμές, γειτονικές σχέσεις και σχέσεις μεταξύ συνιδιοκτητών σε πολυκατοικία — μια εναλλακτική οδός στη δικαστική διαδικασία.",
    metaDescriptionEn:
      "Mediation for disputes over contracts and payments, neighbour relations, and disputes among condominium co-owners — an alternative to litigation.",
    cardBlurb: "Διαφορές από συμβάσεις, πληρωμές, γειτονικές σχέσεις και πολυκατοικίες.",
    cardBlurbEn: "Disputes over contracts, payments, neighbours and condominiums.",
    intro: [
      "Πολλές διαφορές μεταξύ επιχειρήσεων, συνεργατών ή γειτόνων δεν χρειάζεται να καταλήξουν σε πολυετή δικαστική αντιδικία. Η εμπορική και αστική διαμεσολάβηση προσφέρει έναν χώρο όπου τα μέρη μπορούν να συζητήσουν το πρόβλημα με τη βοήθεια ενός ουδέτερου τρίτου και να αναζητήσουν μια λύση που εξυπηρετεί και τις δύο πλευρές, ιδίως όταν υπάρχει συμφέρον να διατηρηθεί η μεταξύ τους σχέση.",
    ],
    introEn: [
      "Many disputes between businesses, business partners or neighbours don't need to end up in years of litigation. Commercial and civil mediation offers a space where the parties can discuss the problem with the help of a neutral third party and look for a solution that works for both sides — particularly where there is an interest in preserving the relationship between them.",
    ],
    whatCanBeMediated: [
      "Διαφορές από εμπορικές συμβάσεις και καθυστερημένες πληρωμές",
      "Διαφορές μεταξύ γειτόνων",
      "Διαφορές μεταξύ συνιδιοκτητών σε πολυκατοικία (κοινόχρηστα, χρήση κοινόχρηστων χώρων)",
    ],
    whatCanBeMediatedEn: [
      "Disputes arising from commercial contracts and late payments",
      "Disputes between neighbours",
      "Disputes among condominium co-owners (common expenses, use of shared areas)",
    ],
    howItWorks: [
      {
        title: "Αρχική ενημερωτική συνάντηση",
        body: "Παρουσιάζεται η διαδικασία και οι βασικές της αρχές στα εμπλεκόμενα μέρη, τα οποία αποφασίζουν ελεύθερα αν θα προχωρήσουν.",
      },
      {
        title: "Συνεδρίες διαμεσολάβησης",
        body: "Τα μέρη συζητούν το ζήτημα δομημένα, με τη διαμεσολαβήτρια να διευκολύνει την επικοινωνία χωρίς να παίρνει θέση υπέρ κάποιας πλευράς.",
      },
      {
        title: "Κατάληξη σε συμφωνία",
        body: "Μια συμφωνία που προκύπτει από διαμεσολάβηση μπορεί να καταγραφεί και να αποκτήσει εκτελεστό τίτλο. Αν δεν επιτευχθεί συμφωνία, τα μέρη παραμένουν ελεύθερα να προσφύγουν στη δικαστική οδό.",
      },
    ],
    howItWorksEn: [
      {
        title: "Initial information session",
        body: "The process and its basic principles are presented to the parties involved, who freely decide whether to proceed.",
      },
      {
        title: "Mediation sessions",
        body: "The parties discuss the matter in a structured way, with the mediator facilitating communication without taking either side's position.",
      },
      {
        title: "Reaching an agreement",
        body: "An agreement reached through mediation can be recorded and given enforceable status. If no agreement is reached, the parties remain free to pursue the court route.",
      },
    ],
  },
];
