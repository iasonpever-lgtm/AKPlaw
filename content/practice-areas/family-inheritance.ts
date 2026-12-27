import type { Pillar } from "../types";

// Οικογενειακό & Κληρονομικό Δίκαιο — 6 sub-pages per the 2026-09 reviewed
// taxonomy. The service items are the reviewed family-law and inheritance
// catalogues from the previous structure, redistributed across the new
// sub-page split (divorce / maintenance / custody & contact / marital
// property / inheritance matters / wills & acceptance). Copy carried over
// from the previous "Οικογενειακό Δίκαιο" and "Κληρονομικό Δίκαιο" pages.
export const familyInheritance: Pillar = {
  slug: "oikogeneiako-klironomiko-dikaio",
  slugEn: "family-inheritance-law",
  title: "Αστικό Δίκαιο",
  titleEn: "Civil Law",
  seoTitle: "Αστικό Δίκαιο | Δικηγόρος Αθήνα",
  seoTitleEn: "Civil Law | Athens Lawyer",
  metaDescription:
    "Διαζύγιο, διατροφή, επιμέλεια και επικοινωνία τέκνων, περιουσιακές σχέσεις συζύγων, κληρονομικές υποθέσεις, διαθήκες και αποδοχή κληρονομίας.",
  metaDescriptionEn:
    "Divorce, maintenance, child custody and contact, marital property relations, inheritance matters, wills and acceptance of inheritance.",
  tagline: "Υποθέσεις αστικού δικαίου: οικογένεια, περιουσιακές σχέσεις και κληρονομική διαδοχή",
  taglineEn: "Civil-law matters: family, property relations and succession",
  intro: [
    "Το Αστικό Δίκαιο καλύπτει ζητήματα που αφορούν τον γάμο και το σύμφωνο συμβίωσης, τις σχέσεις γονέων και τέκνων, τις περιουσιακές σχέσεις των συζύγων και την κληρονομική διαδοχή. Πρόκειται για θέματα που αγγίζουν προσωπικές και οικογενειακές αποφάσεις, γι' αυτό η προσέγγιση ξεκινά πάντα από την κατανόηση της συγκεκριμένης κατάστασης του κάθε ανθρώπου.",
    "Οι παρακάτω ενότητες οργανώνουν τις επιμέρους υπηρεσίες ανά αντικείμενο. Σε κάθε σελίδα επισημαίνεται αν η υπόθεση συνήθως λύνεται με συμφωνία, με εξώδικη διαδικασία ή αν απαιτεί προσφυγή στο δικαστήριο — ώστε από την πρώτη επαφή να έχετε μια ρεαλιστική εικόνα του τι να περιμένετε.",
  ],
  introEn: [
    "Civil Law covers matters relating to marriage and cohabitation agreements, parent-child relationships, the property relations of spouses, and succession. These are matters that touch on personal and family decisions, so the approach always starts with understanding each person's specific situation.",
    "The sections below organise the individual services by subject. Every page notes whether a matter is typically resolved by agreement, through an out-of-court process, or requires recourse to court — so that from the first contact you have a realistic picture of what to expect.",
  ],
  subPages: [
    {
      slug: "diazygio-diastasi",
      slugEn: "divorce-separation",
      title: "Διαζύγιο & Διάσταση",
      titleEn: "Divorce & Separation",
      seoTitle: "Συναινετικό & Κατ' Αντιδικία Διαζύγιο | Διάσταση",
      seoTitleEn: "Consensual & Contested Divorce | Separation",
      metaDescription:
        "Συναινετικό διαζύγιο μέσω gov.gr ή συμβολαιογραφικά, αγωγή διαζυγίου λόγω ισχυρού κλονισμού, ακύρωση ή αναγνώριση ανυπαρξίας γάμου, λύση συμφώνου συμβίωσης.",
      metaDescriptionEn:
        "Consensual divorce via gov.gr or notarially, contested divorce for irretrievable breakdown, annulment or declaration of non-existence of marriage, dissolution of a cohabitation agreement.",
      cardBlurb: "Λύση γάμου με συναίνεση ή κατ' αντιδικία, και λύση συμφώνου συμβίωσης.",
      cardBlurbEn: "Ending a marriage by agreement or through the courts, and dissolving a cohabitation agreement.",
      image: "/images/practice/divorce-separation.jpg",
      intro: [
        "Η σελίδα αυτή απευθύνεται σε όσους προχωρούν στη λύση ενός γάμου ή συμφώνου συμβίωσης. Όταν και οι δύο πλευρές συμφωνούν, η οδός του συναινετικού διαζυγίου είναι συνήθως η πιο σύντομη· όταν δεν υπάρχει συναίνεση, η λύση δίνεται με αγωγή στο αρμόδιο δικαστήριο.",
      ],
      introEn: [
        "This page is for anyone ending a marriage or cohabitation agreement. When both sides agree, the consensual divorce route is usually the shortest; when there is no consent, the matter is resolved by a court action.",
      ],
      services: [
        { name: "Συναινετικό διαζύγιο (συμβολαιογραφικό / πλήρως ψηφιακό μέσω gov.gr)", nameEn: "Consensual divorce (notarial / fully digital via gov.gr)", type: "out-of-court" },
        { name: "Σύνταξη και λύση συμφώνου συμβίωσης", nameEn: "Drafting and dissolving a cohabitation agreement", type: "advisory" },
        { name: "Αγωγή διαζυγίου λόγω ισχυρού κλονισμού της έγγαμης σχέσης", nameEn: "Contested divorce action for irretrievable breakdown", type: "litigation" },
        { name: "Αγωγή ακύρωσης ή αναγνώρισης ανυπαρξίας γάμου", nameEn: "Action for annulment or declaration of non-existence of marriage", type: "litigation" },
      ],
      processNote: [
        "Όταν και οι δύο σύζυγοι συμφωνούν στη λύση του γάμου και στα λοιπά ζητήματα (επιμέλεια, επικοινωνία, διατροφή, χρήση κατοικίας), το συναινετικό διαζύγιο γίνεται πλέον πλήρως ψηφιακά μέσω gov.gr σε απλές περιπτώσεις, ή συμβολαιογραφικά όταν υπάρχουν τέκνα.",
        "Όταν δεν υπάρχει συμφωνία, η υπόθεση προχωράει με αγωγή. Ο χρόνος και η πορεία εξαρτώνται από τα ιδιαίτερα χαρακτηριστικά κάθε υπόθεσης — αυτό συζητιέται αναλυτικά στην αρχική συνάντηση.",
      ],
      processNoteEn: [
        "When both spouses agree on ending the marriage and on the remaining matters (custody, contact, maintenance, use of the family home), a consensual divorce can now be completed fully digitally via gov.gr in simple cases, or notarially when there are children.",
        "When there is no agreement, the matter proceeds by way of a court action. Timing and course depend on the specific features of each case — this is discussed in detail at the initial meeting.",
      ],
      firstMeeting: [
        "Ληξιαρχική πράξη γάμου ή συμφώνου συμβίωσης",
        "Πιστοποιητικά γέννησης τέκνων, αν υπάρχουν",
        "Τυχόν προηγούμενη αλληλογραφία ή έγγραφη συμφωνία μεταξύ των μερών",
      ],
      firstMeetingEn: [
        "Marriage certificate or cohabitation agreement registration",
        "Children's birth certificates, if applicable",
        "Any prior correspondence or written agreement between the parties",
      ],
      relatedLinks: [
        { label: "Επιμέλεια & Επικοινωνία Τέκνων", href: "/oikogeneiako-klironomiko-dikaio/epimeleia-epikoinonia-teknon" },
        { label: "Διατροφή", href: "/oikogeneiako-klironomiko-dikaio/diatrofi" },
      ],
      relatedLinksEn: [
        { label: "Child Custody & Contact", href: "/en/family-inheritance-law/child-custody-contact" },
        { label: "Maintenance", href: "/en/family-inheritance-law/maintenance" },
      ],
    },
    {
      slug: "diatrofi",
      slugEn: "maintenance",
      title: "Διατροφή",
      titleEn: "Maintenance",
      seoTitle: "Διατροφή Τέκνου & Συζύγου | Αγωγή Διατροφής",
      seoTitleEn: "Child & Spousal Maintenance | Maintenance Claims",
      metaDescription:
        "Διατροφή τέκνου και συζύγου κατά τη διάσταση και μετά το διαζύγιο — σύνταξη συμφωνίας ή αγωγή διατροφής, ανάλογα με το αν υπάρχει συναίνεση.",
      metaDescriptionEn:
        "Child and spousal maintenance during separation and after divorce — drafting an agreement or bringing a maintenance action, depending on whether there is consent.",
      cardBlurb: "Διατροφή τέκνου και συζύγου, με συμφωνία ή δικαστικά.",
      cardBlurbEn: "Child and spousal maintenance, by agreement or through the courts.",
      image: "/images/practice/maintenance.jpg",
      intro: [
        "Η διατροφή μπορεί να ρυθμιστεί με συμφωνία των μερών ή, όταν δεν υπάρχει συναίνεση, με αγωγή. Το ύψος της συνδέεται με τις ανάγκες του δικαιούχου και την οικονομική δυνατότητα του υπόχρεου, και μπορεί να αναπροσαρμοστεί όταν αλλάξουν οι συνθήκες.",
      ],
      introEn: [
        "Maintenance can be settled by agreement between the parties or, where there is no consent, by a court action. Its amount is linked to the needs of the person entitled and the financial capacity of the person liable, and can be adjusted when circumstances change.",
      ],
      services: [
        { name: "Σύνταξη ιδιωτικού συμφωνητικού διατροφής τέκνου", nameEn: "Drafting a written agreement on child maintenance", type: "advisory" },
        { name: "Αγωγή διατροφής τέκνου", nameEn: "Action for child maintenance", type: "litigation" },
        { name: "Αγωγή διατροφής συζύγου κατά τη διάσταση και μετά το διαζύγιο", nameEn: "Action for spousal maintenance during separation and after divorce", type: "litigation" },
      ],
      processNote: [
        "Όταν υπάρχει επείγον (π.χ. άμεση ανάγκη κάλυψης εξόδων ανηλίκου), μπορεί να ζητηθεί προσωρινή ρύθμιση της διατροφής με ασφαλιστικά μέτρα, πριν από την εκδίκαση της κύριας αγωγής.",
      ],
      processNoteEn: [
        "When there is urgency (e.g. an immediate need to cover a minor's expenses), a provisional maintenance arrangement can be sought through interim measures, before the main action is heard.",
      ],
      firstMeeting: [
        "Στοιχεία εισοδήματος και περιουσίας και των δύο πλευρών",
        "Αποδείξεις τακτικών δαπανών του τέκνου (σχολείο, δραστηριότητες, ιατρικά)",
        "Τυχόν υφιστάμενη συμφωνία ή δικαστική απόφαση διατροφής",
      ],
      firstMeetingEn: [
        "Income and asset details for both sides",
        "Evidence of the child's regular expenses (school, activities, medical)",
        "Any existing maintenance agreement or court decision",
      ],
    },
    {
      slug: "epimeleia-epikoinonia-teknon",
      slugEn: "child-custody-contact",
      title: "Επιμέλεια & Επικοινωνία Τέκνων",
      titleEn: "Child Custody & Contact",
      seoTitle: "Επιμέλεια, Γονική Μέριμνα & Επικοινωνία με Τέκνα",
      seoTitleEn: "Custody, Parental Responsibility & Contact with Children",
      metaDescription:
        "Ρύθμιση γονικής μέριμνας και επιμέλειας, επικοινωνία γονέα-τέκνου, δικαστική αναγνώριση πατρότητας, υιοθεσία ανηλίκου, δικαστική άδεια για ενέργειες επί περιουσίας ανηλίκου.",
      metaDescriptionEn:
        "Regulating parental responsibility and custody, parent-child contact, judicial recognition of paternity, adoption of a minor, court authorisation to act on a minor's property.",
      cardBlurb: "Γονική μέριμνα, επιμέλεια, επικοινωνία και λοιπά ζητήματα που αφορούν τα τέκνα.",
      cardBlurbEn: "Parental responsibility, custody, contact and other matters concerning children.",
      image: "/images/practice/custody-contact.jpg",
      intro: [
        "Αρκετά από τα ζητήματα που αφορούν τα τέκνα μπορούν να ρυθμιστούν με έγγραφη συμφωνία των γονέων. Όταν δεν υπάρχει συμφωνία, η ρύθμιση γίνεται δικαστικά, με γνώμονα πάντα το συμφέρον του τέκνου.",
      ],
      introEn: [
        "Several matters concerning children can be settled by a written agreement between the parents. When there is no agreement, they are regulated by the court, always with the best interests of the child as the guiding principle.",
      ],
      services: [
        { name: "Σύνταξη ιδιωτικού συμφωνητικού για την επιμέλεια, την επικοινωνία και τη διατροφή τέκνων", nameEn: "Drafting the written agreement on custody, contact and child maintenance", type: "advisory" },
        { name: "Αγωγή ρύθμισης γονικής μέριμνας και επιμέλειας", nameEn: "Action to regulate parental responsibility and custody", type: "litigation" },
        { name: "Αγωγή ρύθμισης επικοινωνίας γονέα-τέκνου", nameEn: "Action to regulate parent-child contact", type: "litigation" },
        { name: "Αγωγή δικαστικής αναγνώρισης πατρότητας", nameEn: "Action for judicial recognition of paternity", type: "litigation" },
        { name: "Αίτηση υιοθεσίας ανηλίκου (εγχώρια)", nameEn: "Petition for adoption of a minor (domestic)", type: "litigation" },
        { name: "Αίτηση δικαστικής άδειας για ενέργειες επί περιουσίας ανηλίκου", nameEn: "Petition for court authorisation to act on a minor's property", type: "litigation" },
      ],
      processNote: [
        "Μια συμφωνία που έχουν διαμορφώσει οι ίδιοι οι γονείς συνήθως λειτουργεί καλύτερα στην καθημερινότητα από μια λύση που επιβάλλεται εξωτερικά — γι' αυτό, όπου υπάρχει περιθώριο, αξίζει να επιχειρηθεί συνεννόηση, ενδεχομένως και μέσω διαμεσολάβησης.",
      ],
      processNoteEn: [
        "An arrangement the parents have shaped themselves usually works better day-to-day than a solution imposed from outside — so, where there is room, it is worth attempting to reach an understanding, possibly through mediation.",
      ],
      firstMeeting: [
        "Πιστοποιητικά γέννησης των τέκνων",
        "Τυχόν προηγούμενη συμφωνία ή δικαστική απόφαση",
        "Σημειώσεις για το πρόγραμμα και τις ανάγκες των τέκνων",
      ],
      firstMeetingEn: [
        "The children's birth certificates",
        "Any prior agreement or court decision",
        "Notes on the children's schedule and needs",
      ],
      relatedLinks: [{ label: "Διαμεσολάβηση", href: "/diamesolavisi" }],
      relatedLinksEn: [{ label: "Mediation", href: "/en/mediation" }],
    },
    {
      slug: "periousiakes-sxeseis-syzygon",
      slugEn: "marital-property-relations",
      title: "Περιουσιακές Σχέσεις Συζύγων",
      titleEn: "Marital Property Relations",
      seoTitle: "Αποκτήματα Γάμου, Κοινοκτημοσύνη & Σύμφωνο Περιουσιακών Σχέσεων",
      seoTitleEn: "Acquisitions During Marriage, Community of Property & Property Agreements",
      metaDescription:
        "Σύμφωνο περιουσιακής σχέσης συζύγων και κοινοκτημοσύνης, ρυθμίσεις συμφώνου συμβίωσης, αγωγή συμμετοχής στα αποκτήματα του γάμου.",
      metaDescriptionEn:
        "Agreement on the matrimonial property regime and community of property, cohabitation-agreement property terms, action for participation in acquisitions during the marriage.",
      cardBlurb: "Ρύθμιση των περιουσιακών σχέσεων στον γάμο και το σύμφωνο συμβίωσης.",
      cardBlurbEn: "Regulating property relations within a marriage or cohabitation agreement.",
      image: "/images/practice/marital-property.jpg",
      intro: [
        "Η σελίδα αυτή αφορά τη ρύθμιση των περιουσιακών σχέσεων μεταξύ συζύγων ή συμβιούντων — είτε εκ των προτέρων, με σύμφωνο, είτε κατά τη λύση της σχέσης, με αξίωση συμμετοχής στα αποκτήματα.",
      ],
      introEn: [
        "This page concerns the regulation of property relations between spouses or cohabiting partners — either in advance, by agreement, or on the ending of the relationship, through a claim for participation in acquisitions.",
      ],
      services: [
        { name: "Σύμφωνο περιουσιακής σχέσης συζύγων / κοινοκτημοσύνης", nameEn: "Agreement on matrimonial property regime / community of property", type: "advisory" },
        { name: "Ρυθμίσεις περιουσιακών σχέσεων στο σύμφωνο συμβίωσης", nameEn: "Property terms within a cohabitation agreement", type: "advisory" },
        { name: "Αγωγή συμμετοχής στα αποκτήματα του γάμου", nameEn: "Action for participation in acquisitions (matrimonial property claim)", type: "litigation" },
      ],
      processNote: [
        "Η αξίωση συμμετοχής στα αποκτήματα υπόκειται σε παραγραφή που τρέχει από τη λύση ή την ακύρωση του γάμου — γι' αυτό δεν πρέπει να καθυστερεί η νομική διαβούλευση μετά το διαζύγιο.",
      ],
      processNoteEn: [
        "The claim for participation in acquisitions is subject to a limitation period running from the dissolution or annulment of the marriage — so legal consultation after a divorce should not be delayed.",
      ],
      firstMeeting: [
        "Στοιχεία της περιουσίας κάθε συζύγου κατά την τέλεση του γάμου και κατά τη λύση του",
        "Τίτλοι κτήσης ακινήτων, στοιχεία τραπεζικών λογαριασμών και επιχειρήσεων",
        "Τυχόν υφιστάμενο σύμφωνο ή προγαμιαία συμφωνία",
      ],
      firstMeetingEn: [
        "Details of each spouse's assets at the time of the marriage and at its dissolution",
        "Property title deeds, bank account and business details",
        "Any existing property agreement or prenuptial arrangement",
      ],
    },
    {
      slug: "klironomikes-ypotheseis",
      slugEn: "inheritance-matters",
      title: "Κληρονομικές Υποθέσεις",
      titleEn: "Inheritance Matters",
      seoTitle: "Νόμιμη Μοίρα, Ακύρωση Διαθήκης & Διανομή Κληρονομιάς",
      seoTitleEn: "Forced Share, Annulment of a Will & Partition of an Estate",
      metaDescription:
        "Αγωγή νόμιμης μοίρας, ακύρωση διαθήκης, αμφισβήτηση αποκλήρωσης, δημοσίευση διαθήκης, διανομή κληρονομιάς μεταξύ συγκληρονόμων, αποδοχή με ευεργέτημα απογραφής, αποποίηση.",
      metaDescriptionEn:
        "Forced-share claims, annulment of a will, challenge to disinheritance, publication of a will, partition among co-heirs, acceptance under benefit of inventory, renunciation.",
      cardBlurb: "Διαφορές μεταξύ κληρονόμων και δικαστικές κληρονομικές υποθέσεις.",
      cardBlurbEn: "Disputes among heirs and contentious succession matters.",
      image: "/images/practice/inheritance-matters.jpg",
      intro: [
        "Αυτή η ενότητα απευθύνεται σε όσους καλούνται να διαχειριστούν μια κληρονομιά από κοινού με άλλους ή να διεκδικήσουν ό,τι τους αναλογεί. Οι διαφορές μεταξύ κληρονόμων — για το κύρος διαθήκης, τη νόμιμη μοίρα ή τη διανομή της περιουσίας — συνήθως καταλήγουν στο δικαστήριο.",
      ],
      introEn: [
        "This section is for anyone who needs to deal with an inheritance alongside others, or to claim their rightful share. Disputes among heirs — over the validity of a will, the forced share, or the division of the estate — usually end up in court.",
      ],
      services: [
        { name: "Δήλωση αποποίησης κληρονομιάς", nameEn: "Declaration of renunciation of inheritance", type: "out-of-court" },
        { name: "Δημοσίευση διαθήκης και αναγνώριση κύρους ιδιόγραφης διαθήκης", nameEn: "Publication of a will and declaration of a holographic will as valid", type: "litigation" },
        { name: "Αγωγή νόμιμης μοίρας ή συμπλήρωσής της", nameEn: "Action for the forced share or its completion", type: "litigation" },
        { name: "Αγωγή ακύρωσης διαθήκης (λόγω πλάνης, απάτης, απειλής, ελαττώματος τύπου ή ικανότητας)", nameEn: "Action to annul a will (mistake, fraud, duress, defect of form or capacity)", type: "litigation" },
        { name: "Αμφισβήτηση αποκλήρωσης", nameEn: "Challenge to disinheritance", type: "litigation" },
        { name: "Διορισμός κηδεμόνα σχολάζουσας κληρονομιάς", nameEn: "Appointment of a curator for a vacant estate", type: "litigation" },
        { name: "Αποποίηση κληρονομιάς για λογαριασμό ανήλικου κληρονόμου", nameEn: "Renunciation on behalf of a minor heir", type: "mixed" },
        { name: "Αποδοχή κληρονομιάς με το ευεργέτημα της απογραφής", nameEn: "Acceptance of inheritance under benefit of inventory", type: "mixed" },
        { name: "Διανομή κληρονομιάς μεταξύ συγκληρονόμων", nameEn: "Partition of the estate among co-heirs", type: "mixed" },
      ],
      processNote: [
        "Η αποποίηση κληρονομιάς υπόκειται σε αποκλειστική προθεσμία από τότε που ο κληρονόμος έλαβε γνώση του θανάτου και του δικαιώματός του — γι' αυτό συνιστάται να μη καθυστερεί η πρώτη νομική διαβούλευση.",
        "Όταν υπάρχει διαφωνία μεταξύ κληρονόμων, ο ακριβής χρόνος εξαρτάται από τον αριθμό των διαδίκων και την πολυπλοκότητα της περιουσίας — θα το συζητήσουμε στη συνάντησή σας.",
      ],
      processNoteEn: [
        "Renouncing an inheritance is subject to a strict deadline running from when the heir became aware of the death and of their right — which is why it's worth not delaying the first legal consultation.",
        "When heirs disagree, the exact timing depends on the number of parties and the complexity of the estate — this is discussed at your meeting.",
      ],
      firstMeeting: [
        "Ληξιαρχική πράξη θανάτου",
        "Διαθήκη, αν υπάρχει, ή στοιχεία για τυχόν εξ αδιαθέτου κληρονόμους",
        "Πιστοποιητικό εγγυτέρων συγγενών",
        "Στοιχεία της κληρονομιαίας περιουσίας (ακίνητα, τραπεζικοί λογαριασμοί, οφειλές)",
      ],
      firstMeetingEn: [
        "Death certificate",
        "The will, if one exists, or details of any intestate heirs",
        "Certificate of next of kin",
        "Details of the estate (real property, bank accounts, debts)",
      ],
    },
    {
      slug: "diathikes-apodoxi-klironomias",
      slugEn: "wills-acceptance-inheritance",
      title: "Διαθήκες & Αποδοχή Κληρονομίας",
      titleEn: "Wills & Acceptance of Inheritance",
      seoTitle: "Σύνταξη Διαθήκης, Αποδοχή Κληρονομιάς & Δήλωση Φόρου",
      seoTitleEn: "Drafting a Will, Acceptance of Inheritance & Tax Return",
      metaDescription:
        "Σύνταξη ιδιόγραφης, δημόσιας ή μυστικής διαθήκης, σχεδιασμός διαδοχής με δωρεές εν ζωή και γονικές παροχές, συμβολαιογραφική αποδοχή κληρονομιάς και μεταγραφή, δήλωση φόρου κληρονομιάς.",
      metaDescriptionEn:
        "Drafting a holographic, public or secret will, succession planning through lifetime gifts and parental provisions, notarial acceptance of inheritance and registration, filing the inheritance tax return.",
      cardBlurb: "Σύνταξη διαθήκης, σχεδιασμός διαδοχής και ολοκλήρωση της αποδοχής κληρονομιάς.",
      cardBlurbEn: "Drafting a will, succession planning, and completing the acceptance of an inheritance.",
      image: "/images/practice/wills-acceptance.jpg",
      intro: [
        "Αυτή η σελίδα αφορά όσους σχεδιάζουν εκ των προτέρων τη διαδοχή της περιουσίας τους, καθώς και όσους καλούνται να ολοκληρώσουν τη διαδικασία αποδοχής μιας κληρονομιάς. Πρόκειται κατά κύριο λόγο για συμβουλευτική και συμβολαιογραφική εργασία.",
      ],
      introEn: [
        "This page is for anyone planning ahead for the succession of their estate, as well as anyone who needs to complete the process of accepting an inheritance. This is mainly advisory and notarial work.",
      ],
      services: [
        { name: "Σύνταξη και νομική συμβουλή για ιδιόγραφη διαθήκη", nameEn: "Preparing and advising on a holographic will", type: "advisory" },
        { name: "Σύνταξη δημόσιας ή μυστικής διαθήκης", nameEn: "Preparing a public or secret will", type: "advisory" },
        { name: "Σχεδιασμός κληρονομικής διαδοχής μέσω δωρεών εν ζωή και γονικών παροχών", nameEn: "Estate planning through lifetime gifts and parental provisions", type: "advisory" },
        { name: "Συμβολαιογραφική αποδοχή κληρονομιάς και μεταγραφή", nameEn: "Notarial acceptance of inheritance and registration", type: "advisory" },
        { name: "Υποβολή δήλωσης φόρου κληρονομιάς", nameEn: "Filing the inheritance tax return", type: "advisory" },
      ],
      processNote: [
        "Η δήλωση φόρου κληρονομιάς και η αποδοχή έχουν προθεσμίες που ξεκινούν από τον θάνατο ή τη δημοσίευση της διαθήκης. Η έγκαιρη οργάνωση των δικαιολογητικών αποτρέπει προσαυξήσεις και καθυστερήσεις στη μεταγραφή.",
      ],
      processNoteEn: [
        "The inheritance tax return and the acceptance carry deadlines running from the death or the publication of the will. Organising the supporting documents in good time avoids surcharges and delays in registration.",
      ],
      firstMeeting: [
        "Στοιχεία ταυτότητας και ΑΦΜ",
        "Κατάλογος περιουσιακών στοιχείων προς διάθεση ή προς αποδοχή",
        "Υφιστάμενη διαθήκη ή τίτλοι κτήσης των ακινήτων",
      ],
      firstMeetingEn: [
        "Identity details and tax number",
        "A list of the assets to be disposed of or accepted",
        "Any existing will or the property title deeds",
      ],
    },
  ],
};
