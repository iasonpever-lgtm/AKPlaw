import type { Pillar } from "../types";

// Εταιρικό & Εμπορικό Δίκαιο — 4 sub-pages per the 2026-09 reviewed taxonomy
// (formation & operation / commercial contracts / corporate & commercial
// disputes / employment contracts). There is no stand-alone debt-collection
// sub-item; payment-order work lives under "Corporate & Commercial Disputes".
// Copy carried over from the previous Corporate & Commercial pillar.
export const corporateCommercial: Pillar = {
  slug: "etairiko-emporiko-dikaio",
  slugEn: "corporate-commercial-law",
  title: "Εταιρικό & Εμπορικό Δίκαιο",
  titleEn: "Corporate & Commercial Law",
  seoTitle: "Δικηγόρος Εταιρικού Δικαίου — Σύσταση ΙΚΕ, Συμβάσεις, Διαφορές",
  seoTitleEn: "Corporate Lawyer — Company Formation, Contracts, Disputes",
  metaDescription:
    "Σύσταση και λειτουργία εταιρειών, εμπορικές συμβάσεις, εταιρικές και εμπορικές διαφορές, διαταγές πληρωμής και είσπραξη απαιτήσεων, συμβάσεις εργασίας.",
  metaDescriptionEn:
    "Company formation and operation, commercial contracts, corporate and commercial disputes, payment orders and debt recovery, employment contracts.",
  tagline: "Σύσταση εταιρειών, συμβάσεις, διαφορές και εργασιακές σχέσεις",
  taglineEn: "Company formation, contracts, disputes and employment",
  intro: [
    "Ο τομέας του Εταιρικού και Εμπορικού Δικαίου καλύπτει τον κύκλο ζωής μιας επιχείρησης — από τη σύσταση και την καταστατική λειτουργία, μέχρι τις εμπορικές συμβάσεις, τις εταιρικές και εμπορικές διαφορές και τις σχέσεις εργασίας. Απευθύνεται τόσο σε ατομικές επιχειρήσεις όσο και σε μικρές και μεσαίες εταιρείες.",
    "Οι επιμέρους σελίδες οργανώνουν τις υπηρεσίες ανά στάδιο και σημειώνουν πού μια υπόθεση συνήθως λύνεται με σύνταξη ή συμβουλευτική εργασία και πού απαιτείται δικαστική οδός.",
  ],
  introEn: [
    "The Corporate and Commercial Law area covers a business's whole lifecycle — from formation and constitutional matters, through commercial contracts, corporate and commercial disputes, and employment relationships. It is aimed at sole proprietorships as much as small and medium-sized companies.",
    "The individual pages organise services by stage and note where a matter is usually resolved through drafting or advisory work and where it requires the court route.",
  ],
  subPages: [
    {
      slug: "sistasi-leitourgia-etairion",
      slugEn: "company-formation-operation",
      title: "Σύσταση & Λειτουργία Εταιρειών",
      titleEn: "Company Formation & Operation",
      seoTitle: "Σύσταση ΙΚΕ μέσω e-ΥΜΣ & Λειτουργία Εταιρείας",
      seoTitleEn: "IKE Company Formation via e-ΥΜΣ & Company Operation",
      metaDescription:
        "Σύσταση ΙΚΕ μέσω e-ΥΜΣ με πρότυπο ή εξειδικευμένο καταστατικό, μονοπρόσωπη ΙΚΕ, έναρξη ατομικής επιχείρησης, τροποποίηση καταστατικού, πρακτικά, λύση και εκκαθάριση εταιρείας.",
      metaDescriptionEn:
        "Setting up an IKE via e-ΥΜΣ with a standard or bespoke charter, single-member IKE, starting a sole proprietorship, amending articles, minutes, company dissolution and liquidation.",
      cardBlurb: "Σύσταση, τροποποίηση, διοίκηση και λύση εταιρειών.",
      cardBlurbEn: "Forming, amending, governing and dissolving companies.",
      image: "/images/practice/company-formation.jpg",
      intro: [
        "Απευθύνεται σε όποιον ξεκινά νέα επιχειρηματική δραστηριότητα ή χρειάζεται νομική υποστήριξη στη λειτουργία υφιστάμενης εταιρείας — από την επιλογή εταιρικού τύπου και τη σύσταση, μέχρι τις καταστατικές τροποποιήσεις και, όταν χρειαστεί, τη λύση και εκκαθάριση.",
      ],
      introEn: [
        "For anyone starting a new business or needing legal support running an existing company — from choosing a company type and forming it, through constitutional amendments and, when needed, dissolution and liquidation.",
      ],
      services: [
        { name: "Σύσταση Ιδιωτικής Κεφαλαιουχικής Εταιρείας (ΙΚΕ) μέσω e-ΥΜΣ με πρότυπο καταστατικό", nameEn: "Incorporation of a Private Company (IKE) via e-ΥΜΣ using the standardised template", type: "advisory" },
        { name: "Σύνταξη εξειδικευμένου καταστατικού ΙΚΕ με εξωκεφαλαιακές και εγγυητικές εισφορές", nameEn: "Drafting bespoke IKE articles including non-capital and guarantee contributions", type: "advisory" },
        { name: "Σύσταση μονοπρόσωπης ΙΚΕ", nameEn: "Incorporation of a single-member IKE", type: "advisory" },
        { name: "Έναρξη ατομικής επιχείρησης — εγγραφή ΓΕΜΗ, έναρξη στη ΔΟΥ, εγγραφή σε ασφαλιστικό φορέα", nameEn: "Setting up a sole proprietorship — GEMI registration, tax commencement, social-security registration", type: "advisory" },
        { name: "Προέγκριση και δέσμευση επωνυμίας και διακριτικού τίτλου στο ΓΕΜΗ", nameEn: "Pre-approval and reservation of the company name and distinctive title in GEMI", type: "advisory" },
        { name: "Τροποποίηση καταστατικού και κωδικοποίηση σε ενιαίο κείμενο", nameEn: "Amendment of the articles of association and consolidation into a single text", type: "advisory" },
        { name: "Σύνταξη πρακτικών Διοικητικού Συμβουλίου και αποφάσεων διαχειριστών", nameEn: "Drafting board of directors' minutes and managers' resolutions", type: "advisory" },
        { name: "Διορισμός, παύση και παραίτηση διαχειριστών/μελών Δ.Σ. και ρύθμιση εκπροσώπησης", nameEn: "Appointment, removal and resignation of managers / board members and regulation of representation", type: "advisory" },
        { name: "Λύση και εκκαθάριση ΟΕ/ΕΕ/ΙΚΕ και διαγραφή από το ΓΕΜΗ", nameEn: "Dissolution and liquidation of an OE / EE / IKE and deletion from GEMI", type: "advisory" },
      ],
      processNote: [
        "Η σύσταση ΙΚΕ μέσω e-ΥΜΣ με πρότυπο καταστατικό είναι η ταχύτερη οδός για απλές εταιρικές δομές. Όταν χρειάζονται ειδικοί όροι — π.χ. εξωκεφαλαιακές εισφορές, ειδική διαχείριση — απαιτείται εξειδικευμένο καταστατικό, το οποίο ακολουθεί λίγο διαφορετική διαδικασία έγκρισης.",
        "Η τυπική δέσμη εγγράφων περιλαμβάνει το καταστατικό, αποδεικτικά ταυτότητας/ΑΦΜ των εταίρων, και στοιχεία της έδρας.",
      ],
      processNoteEn: [
        "Forming an IKE via e-ΥΜΣ with the standardised template is the fastest route for simple company structures. When special terms are needed — e.g. non-capital contributions, special management arrangements — bespoke articles are required, which follow a slightly different approval process.",
        "The typical document set includes the articles of association, proof of identity/tax number for the partners, and details of the registered office.",
      ],
      firstMeeting: [
        "Στοιχεία ταυτότητας και ΑΦΜ των ιδρυτικών μελών",
        "Προτεινόμενη επωνυμία/διακριτικός τίτλος και έδρα",
        "Πρόχειρη περιγραφή του εταιρικού σκοπού και της κατανομής μεριδίων",
      ],
      firstMeetingEn: [
        "Identity details and tax numbers of the founding members",
        "Proposed company name/distinctive title and registered office",
        "A rough description of the corporate purpose and share allocation",
      ],
    },
    {
      slug: "emporikes-symvaseis",
      slugEn: "commercial-contracts",
      title: "Εμπορικές Συμβάσεις",
      titleEn: "Commercial Contracts",
      seoTitle: "Σύνταξη Εμπορικών Συμβάσεων, NDA & Ρητρών Μη Ανταγωνισμού",
      seoTitleEn: "Drafting Commercial Contracts, NDAs & Non-Compete Clauses",
      metaDescription:
        "Σύνταξη σύμβασης προμήθειας, διανομής, παροχής υπηρεσιών με SLA, συμφωνίας εμπιστευτικότητας (NDA), επαγγελματικής μίσθωσης και ρητρών μη ανταγωνισμού.",
      metaDescriptionEn:
        "Drafting supply, distribution and SLA-backed services contracts, NDAs, commercial leases and non-compete covenants.",
      cardBlurb: "Εμπορικές συμβάσεις, NDA και ρήτρες μη ανταγωνισμού.",
      cardBlurbEn: "Commercial contracts, NDAs and non-compete covenants.",
      image: "/images/practice/commercial-contracts.jpg",
      intro: [
        "Απευθύνεται σε επιχειρήσεις που χρειάζονται σύνταξη ή έλεγχο συμβάσεων με προμηθευτές, διανομείς, πελάτες ή συνεργάτες, ώστε οι εμπορικές τους σχέσεις να είναι εξαρχής σαφείς και νομικά ασφαλείς.",
      ],
      introEn: [
        "For businesses that need contracts drafted or reviewed with suppliers, distributors, customers or partners, so their commercial relationships are clear and legally sound from the outset.",
      ],
      services: [
        { name: "Σύνταξη σύμβασης προμήθειας αγαθών", nameEn: "Drafting a goods supply agreement", type: "advisory" },
        { name: "Σύνταξη σύμβασης (αποκλειστικής) διανομής", nameEn: "Drafting an (exclusive) distribution agreement", type: "advisory" },
        { name: "Σύνταξη σύμβασης παροχής υπηρεσιών/έργου Β2Β με SLA", nameEn: "Drafting a B2B services / works contract with an SLA", type: "advisory" },
        { name: "Σύνταξη μονομερούς ή αμοιβαίας συμφωνίας εμπιστευτικότητας (NDA)", nameEn: "Drafting a one-way or mutual non-disclosure agreement", type: "advisory" },
        { name: "Σύνταξη επαγγελματικής μίσθωσης", nameEn: "Drafting a commercial lease", type: "advisory" },
        { name: "Ρήτρες μη ανταγωνισμού και μη προσέλκυσης πελατείας/προσωπικού για στελέχη και συνεργάτες", nameEn: "Non-compete and non-solicitation covenants for executives and contractors", type: "advisory" },
      ],
      processNote: [
        "Ο έγκαιρος έλεγχος μιας σύμβασης πριν την υπογραφή είναι κατά κανόνα φθηνότερος και ταχύτερος από τη διαχείριση μιας διαφοράς που προκύπτει αργότερα από ασαφείς όρους.",
      ],
      processNoteEn: [
        "Reviewing a contract in good time before signing is, as a rule, cheaper and faster than managing a dispute that later arises from unclear terms.",
      ],
      firstMeeting: [
        "Τυχόν υφιστάμενο σχέδιο σύμβασης ή προηγούμενη συμφωνία",
        "Στοιχεία των συμβαλλομένων μερών",
        "Σημείωμα με τους εμπορικούς όρους που έχουν ήδη συμφωνηθεί",
      ],
      firstMeetingEn: [
        "Any existing draft contract or prior agreement",
        "Details of the contracting parties",
        "A note of the commercial terms already agreed",
      ],
    },
    {
      slug: "etairikes-emporikes-diafores",
      slugEn: "corporate-commercial-disputes",
      title: "Εταιρικές & Εμπορικές Διαφορές",
      titleEn: "Corporate & Commercial Disputes",
      seoTitle: "Διαταγή Πληρωμής, Εταιρικές Διαφορές & Αθέμιτος Ανταγωνισμός",
      seoTitleEn: "Payment Orders, Corporate Disputes & Unfair Competition",
      metaDescription:
        "Διαταγή πληρωμής βάσει τιμολογίων, επιταγής ή συναλλαγματικής, αγωγές σχετικά με αποφάσεις γενικής συνέλευσης, ευθύνη διαχειριστών, αποκλεισμός εταίρου, αθέμιτος ανταγωνισμός και προστασία εμπορικού απορρήτου.",
      metaDescriptionEn:
        "Payment orders based on invoices, cheques or bills of exchange, actions concerning general meeting resolutions, director liability, exclusion of a partner, unfair competition and trade-secret protection.",
      cardBlurb: "Εισπράξεις, εσωτερικές εταιρικές διαφορές και προστασία από αθέμιτο ανταγωνισμό.",
      cardBlurbEn: "Debt recovery, internal corporate disputes and protection against unfair competition.",
      image: "/images/practice/corporate-disputes.jpg",
      intro: [
        "Απευθύνεται σε επιχειρήσεις που χρειάζονται να εισπράξουν οφειλόμενα ποσά ή αντιμετωπίζουν εσωτερική εταιρική διαφορά — μεταξύ μετόχων/εταίρων ή σχετικά με τη διαχείριση — καθώς και σε όσους θίγονται από πρακτικές αθέμιτου ανταγωνισμού. Οι περισσότερες από αυτές τις υποθέσεις ακολουθούν δικαστική ή οιονεί δικαστική οδό.",
      ],
      introEn: [
        "For businesses that need to recover amounts owed, or that face an internal corporate dispute — between shareholders/partners, or concerning management — and for those harmed by unfair-competition practices. Most of these matters follow a judicial or quasi-judicial route.",
      ],
      services: [
        { name: "Έκδοση διαταγής πληρωμής βάσει τιμολογίων και εμπορικής σύμβασης", nameEn: "Obtaining a payment order based on invoices and a commercial contract", type: "litigation" },
        { name: "Έκδοση διαταγής πληρωμής βάσει ακάλυπτης επιταγής", nameEn: "Obtaining a payment order on a dishonoured cheque", type: "litigation" },
        { name: "Έκδοση διαταγής πληρωμής βάσει συναλλαγματικής ή γραμματίου σε διαταγή", nameEn: "Obtaining a payment order on a bill of exchange or promissory note", type: "litigation" },
        { name: "Αγωγές σχετικά με το κύρος αποφάσεων γενικής συνέλευσης Α.Ε.", nameEn: "Actions concerning the validity of AE general meeting resolutions", type: "litigation" },
        { name: "Εταιρική αγωγή ευθύνης μελών Δ.Σ. ή διαχειριστών", nameEn: "Derivative/company action for the liability of directors or managers", type: "litigation" },
        { name: "Αίτηση έκτακτου ελέγχου και άσκηση δικαιώματος πληροφόρησης μετόχου/εταίρου", nameEn: "Application for an extraordinary audit and exercise of a shareholder's/member's information rights", type: "litigation" },
        { name: "Αίτηση αποκλεισμού εταίρου ή δικαστικής αποχώρησης (ΟΕ/ΕΕ/ΙΚΕ)", nameEn: "Petition for the exclusion of a partner/member or for judicial withdrawal (OE/EE/IKE)", type: "litigation" },
        { name: "Αγωγή και ασφαλιστικά μέτρα αθέμιτου ανταγωνισμού (παράλειψη, άρση, αποζημίωση)", nameEn: "Action and interim measures for unfair competition (cease-and-desist, removal, damages)", type: "mixed" },
        { name: "Προστασία εμπορικού απορρήτου — εξώδικη όχληση, ασφαλιστικά μέτρα και αγωγή", nameEn: "Trade-secret protection — formal notice, interim measures and action", type: "mixed" },
      ],
      processNote: [
        "Η διαταγή πληρωμής είναι ταχύτερη οδός από την τακτική αγωγή όταν η απαίτηση αποδεικνύεται με έγγραφο (τιμολόγιο, επιταγή, συναλλαγματική) — εκδίδεται χωρίς πλήρη εκδίκαση, αλλά ο οφειλέτης διατηρεί δικαίωμα ανακοπής.",
        "Στις εταιρικές διαφορές, η πορεία και το αρμόδιο δικαστήριο εξαρτώνται από τον εταιρικό τύπο — αυτό αποσαφηνίζεται στην αρχική συνάντηση.",
      ],
      processNoteEn: [
        "A payment order is faster than an ordinary action when the claim is evidenced in writing (invoice, cheque, bill of exchange) — it is issued without a full hearing, though the debtor retains a right to object.",
        "In corporate disputes, the process and the competent court depend on the company type — this is clarified at the initial meeting.",
      ],
      firstMeeting: [
        "Τα έγγραφα που τεκμηριώνουν την απαίτηση (τιμολόγια, σύμβαση, επιταγή)",
        "Καταστατικό της εταιρείας και πρακτικά σχετικά με το επίδικο ζήτημα",
        "Αλληλογραφία με τον οφειλέτη ή τα λοιπά εμπλεκόμενα μέρη",
      ],
      firstMeetingEn: [
        "The documents evidencing the claim (invoices, contract, cheque)",
        "The company's articles of association and any minutes relevant to the dispute",
        "Correspondence with the debtor or the other parties involved",
      ],
    },
    {
      slug: "symvaseis-ergasias",
      slugEn: "employment-contracts",
      title: "Συμβάσεις Εργασίας",
      titleEn: "Employment Contracts",
      seoTitle: "Σύνταξη Σύμβασης Εργασίας & Ρήτρας Μη Ανταγωνισμού",
      seoTitleEn: "Drafting Employment Contracts & Non-Compete Clauses",
      metaDescription:
        "Σύνταξη σύμβασης εργασίας αορίστου και ορισμένου χρόνου, ρήτρα δοκιμαστικής περιόδου, ρήτρα μη ανταγωνισμού και εμπιστευτικότητας για στελέχη.",
      metaDescriptionEn:
        "Drafting open-ended and fixed-term employment contracts, probation clauses, non-compete and confidentiality clauses for executives.",
      cardBlurb: "Σύνταξη συμβάσεων εργασίας και προστατευτικών ρητρών για εργοδότες.",
      cardBlurbEn: "Drafting employment contracts and protective clauses for employers.",
      image: "/images/practice/employment-contracts.jpg",
      intro: [
        "Απευθύνεται σε επιχειρήσεις που χρειάζονται σύνταξη ή αναθεώρηση συμβάσεων εργασίας και συνοδευτικών ρητρών, ώστε η σχέση εργασίας να είναι εξαρχής σαφής και νομικά ασφαλής.",
      ],
      introEn: [
        "For businesses that need employment contracts and accompanying clauses drafted or revised, so the employment relationship is clear and legally sound from the outset.",
      ],
      services: [
        { name: "Σύνταξη σύμβασης εργασίας αορίστου χρόνου", nameEn: "Drafting an open-ended employment contract", type: "advisory" },
        { name: "Σύνταξη σύμβασης ορισμένου χρόνου / έργου", nameEn: "Fixed-term / project contract drafting", type: "advisory" },
        { name: "Ρήτρα δοκιμαστικής περιόδου", nameEn: "Probation-period clause", type: "advisory" },
        { name: "Ρήτρα μη ανταγωνισμού μετά τη λύση της σύμβασης", nameEn: "Post-termination non-compete clause", type: "advisory" },
        { name: "Ρήτρα εμπιστευτικότητας / προστασίας εμπορικού απορρήτου", nameEn: "Confidentiality / trade-secret clause", type: "advisory" },
      ],
      processNote: [
        "Οι ρήτρες μη ανταγωνισμού μετά τη λύση της σύμβασης πρέπει να είναι εύλογες ως προς τη διάρκεια, τη γεωγραφική έκταση και το αντικείμενο, ώστε να είναι εφαρμόσιμες — μια υπερβολικά ευρεία ρήτρα κινδυνεύει να κριθεί ανίσχυρη.",
      ],
      processNoteEn: [
        "Post-termination non-compete clauses need to be reasonable in duration, geographic scope and subject matter to be enforceable — an overly broad clause risks being held invalid.",
      ],
      firstMeeting: [
        "Βασικά στοιχεία της θέσης εργασίας (καθήκοντα, αποδοχές, τόπος εργασίας)",
        "Τυχόν υφιστάμενο πρότυπο σύμβασης της επιχείρησης",
      ],
      firstMeetingEn: [
        "Key details of the role (duties, pay, place of work)",
        "Any existing template contract used by the business",
      ],
    },
  ],
};
