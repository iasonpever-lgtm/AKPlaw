import type { Pillar } from "../types";

// Δίκαιο Ακινήτων — 4 sub-pages per the 2026-09 reviewed taxonomy. Service
// items carried over from the previous Real Estate pillar (buying/selling,
// cadastre/title, leases/condominiums) plus the ownership-dispute litigation
// items previously under Family & Civil Law's "Property & Ownership Disputes"
// page, which now live here. The previous stand-alone "Planning & Building
// Compliance" page is not in the reviewed nav; its pre-transfer engineer's
// certificate / Electronic Building ID check is folded into Property Sales &
// Transfers.
export const realEstate: Pillar = {
  slug: "akinita",
  slugEn: "real-estate",
  title: "Δίκαιο Ακινήτων",
  titleEn: "Real Estate Law",
  seoTitle: "Δικηγόρος Ακινήτων — Αγοραπωλησίες, Κτηματολόγιο, Μισθώσεις",
  seoTitleEn: "Real Estate Lawyer — Sales, Land Registry, Leases",
  metaDescription:
    "Αγοραπωλησίες και μεταβιβάσεις ακινήτων, έλεγχος τίτλων και Κτηματολόγιο, μισθώσεις ακινήτων, ιδιοκτησιακές διαφορές και οριζόντια ιδιοκτησία.",
  metaDescriptionEn:
    "Property sales and transfers, title searches and Land Registry, property leases, ownership disputes and horizontal property.",
  tagline: "Αγοραπωλησίες, τίτλοι, μισθώσεις και ιδιοκτησιακές διαφορές",
  taglineEn: "Sales, titles, leases and ownership disputes",
  intro: [
    "Ο τομέας του Δικαίου Ακινήτων καλύπτει τη νομική πλευρά μιας συναλλαγής ή διαχείρισης ακινήτου — από τον έλεγχο τίτλων πριν από μια αγορά, μέχρι τη σύνταξη μισθωτηρίου ή την επίλυση μιας ιδιοκτησιακής διαφοράς. Η προσέγγιση είναι κατά κύριο λόγο συναλλακτική και διαδικαστική: έλεγχοι, συντάξεις εγγράφων, αιτήσεις σε δημόσιους φορείς.",
    "Οι επενδυτικές άδειες διαμονής μέσω απόκτησης ακινήτου (Golden Visa) αντιμετωπίζονται ως ξεχωριστή ενότητα — δείτε τη σελίδα Golden Visa.",
  ],
  introEn: [
    "The Real Estate Law area covers the legal side of a property transaction or of managing a property — from a title check before a purchase, to drafting a lease or resolving an ownership dispute. The approach is mainly transactional and procedural: checks, drafting documents, applications to public authorities.",
    "Investor residence permits through the acquisition of property (the Golden Visa) are handled as a separate section — see the Golden Visa page.",
  ],
  subPages: [
    {
      slug: "agorapolisies-metavivaseis-akiniton",
      slugEn: "property-sales-transfers",
      title: "Αγοραπωλησίες & Μεταβιβάσεις Ακινήτων",
      titleEn: "Property Sales & Transfers",
      seoTitle: "Συμβόλαιο Αγοραπωλησίας Ακινήτου & Νομικός Έλεγχος",
      seoTitleEn: "Property Sale Contracts & Legal Due Diligence",
      metaDescription:
        "Σύνταξη προσυμφώνου και συμβολαίου αγοραπωλησίας, πλήρης νομικός έλεγχος ακινήτου, παράσταση στο συμβολαιογραφείο, μεταγραφή, γονική παροχή και δωρεά ακινήτου.",
      metaDescriptionEn:
        "Drafting the preliminary and sale-purchase contracts, full property legal due diligence, attending the notarial signing, registration, parental gift and donation of property.",
      cardBlurb: "Νομικός έλεγχος, σύνταξη συμβολαίου και ολοκλήρωση της μεταβίβασης.",
      cardBlurbEn: "Legal due diligence, contract drafting and completing the transfer.",
      image: "/images/practice/property-sales-transfers.jpg",
      intro: [
        "Απευθύνεται σε όποιον αγοράζει, πωλεί ή μεταβιβάζει ακίνητο και χρειάζεται νομική κάλυψη σε όλα τα στάδια — από τον έλεγχο πριν δεσμευτεί, μέχρι την υπογραφή του συμβολαίου και τη μεταγραφή του. Ο έλεγχος τίτλων είναι το στάδιο που προστατεύει περισσότερο τον αγοραστή και δεν θα πρέπει ποτέ να παραλείπεται.",
      ],
      introEn: [
        "For anyone buying, selling or transferring a property who needs legal cover at every stage — from the check before committing, through to signing the contract and registering it. The title check is the stage that protects a buyer most, and it should never be skipped.",
      ],
      services: [
        { name: "Πλήρης νομικός έλεγχος ακινήτου (due diligence)", nameEn: "Full property legal due diligence", type: "advisory" },
        { name: "Σύνταξη προσυμφώνου πώλησης / συμφωνητικού δέσμευσης", nameEn: "Drafting the preliminary sale agreement / reservation agreement", type: "advisory" },
        { name: "Έλεγχος και σύνταξη συμβολαίου αγοραπωλησίας", nameEn: "Reviewing and drafting the sale-purchase deed", type: "advisory" },
        { name: "Έλεγχος βεβαίωσης μηχανικού και Ηλεκτρονικής Ταυτότητας Κτιρίου προ μεταβίβασης", nameEn: "Checking the engineer's certificate and Electronic Building ID pre-transfer", type: "advisory" },
        { name: "Παράσταση κατά την υπογραφή του συμβολαίου", nameEn: "Attending the notarial signing", type: "advisory" },
        { name: "Μεταγραφή συμβολαίου και έκδοση πιστοποιητικών", nameEn: "Registration of the deed and issue of certificates", type: "advisory" },
        { name: "Γονική παροχή / δωρεά ακινήτου", nameEn: "Parental gift / donation of property", type: "advisory" },
      ],
      processNote: [
        "Ο έλεγχος τίτλων προηγείται πάντα της δέσμευσης οποιουδήποτε ποσού· εξετάζει την αλυσίδα κυριότητας, τυχόν βάρη (υποθήκες, προσημειώσεις, κατασχέσεις) και τη συμφωνία του ακινήτου με την κτηματολογική και πολεοδομική εικόνα.",
        "Μετά την υπογραφή, το συμβόλαιο πρέπει να μεταγραφεί στο αρμόδιο Κτηματολογικό Γραφείο ώστε η μεταβίβαση να παράγει πλήρη έννομα αποτελέσματα έναντι τρίτων.",
      ],
      processNoteEn: [
        "The title check always precedes committing any funds; it examines the chain of ownership, any encumbrances (mortgages, prenotations, seizures), and whether the property matches its cadastral and planning record.",
        "After signing, the deed must be registered with the competent Land Registry/Cadastre Office for the transfer to take full legal effect against third parties.",
      ],
      firstMeeting: [
        "Τίτλος κτήσης του πωλητή (συμβόλαιο, κληρονομητήριο)",
        "Πρόσφατο κτηματολογικό απόσπασμα, αν είναι διαθέσιμο",
        "Οικοδομική άδεια και τυχόν βεβαίωση μηχανικού",
        "Στοιχεία επικοινωνίας συμβολαιογράφου/μεσίτη, εφόσον υπάρχουν",
      ],
      firstMeetingEn: [
        "The seller's title deed (deed of purchase, certificate of inheritance)",
        "A recent cadastral excerpt, if available",
        "The building permit and any engineer's certificate",
        "Contact details for the notary/estate agent, if any",
      ],
      relatedLinks: [{ label: "Έλεγχος Τίτλων & Κτηματολόγιο", href: "/akinita/elegxos-titlon-ktimatologio" }],
      relatedLinksEn: [{ label: "Title Searches & Land Registry", href: "/en/real-estate/title-searches-land-registry" }],
    },
    {
      slug: "elegxos-titlon-ktimatologio",
      slugEn: "title-searches-land-registry",
      title: "Έλεγχος Τίτλων & Κτηματολόγιο",
      titleEn: "Title Searches & Land Registry",
      seoTitle: "Έρευνα Τίτλων στο Υποθηκοφυλακείο & Διόρθωση Κτηματολογίου",
      seoTitleEn: "Title Searches at the Land Registry & Cadastre Corrections",
      metaDescription:
        "Είκοσαετής έρευνα τίτλων, έλεγχος κτηματολογικού φύλλου και διαγράμματος, διόρθωση εγγραφής «αγνώστου ιδιοκτήτη», δήλωση ακινήτου κατά την κτηματογράφηση, διόρθωση πρόδηλου σφάλματος, άρση προσημείωσης.",
      metaDescriptionEn:
        "Twenty-year title search, checking the cadastral folio and diagram, correcting an \"unknown owner\" entry, declaring property during a cadastral survey, correcting a manifest error, lifting a mortgage prenotation.",
      cardBlurb: "Έρευνα τίτλων, διορθώσεις κτηματολογικών εγγραφών και άρση βαρών.",
      cardBlurbEn: "Title searches, cadastral entry corrections and lifting encumbrances.",
      image: "/images/practice/title-land-registry.jpg",
      intro: [
        "Η σελίδα αυτή αφορά την έρευνα των τίτλων ενός ακινήτου και τη διαχείριση ζητημάτων που προκύπτουν από τις κτηματολογικές εγγραφές — λανθασμένα στοιχεία, εγγραφή ως «άγνωστος ιδιοκτήτης», ή ανάγκη δήλωσης ακινήτου κατά την κτηματογράφηση μιας περιοχής. Αρκετές από αυτές τις διορθώσεις γίνονται με απευθείας αίτηση στο Κτηματολογικό Γραφείο, χωρίς δικαστική διαδικασία.",
      ],
      introEn: [
        "This page covers searching a property's titles and handling issues arising from cadastral entries — incorrect details, a registration as \"unknown owner\", or the need to declare a property during a cadastral survey of an area. Several of these corrections are made by direct application to the Cadastre Office, without going to court.",
      ],
      services: [
        { name: "Είκοσαετής έρευνα τίτλων στο Υποθηκοφυλακείο", nameEn: "20-year title search at the Land Registry", type: "advisory" },
        { name: "Έλεγχος κτηματολογικού φύλλου και διαγράμματος", nameEn: "Cadastral folio and diagram check", type: "advisory" },
        { name: "Δήλωση ακινήτου κατά την κτηματογράφηση", nameEn: "Property declaration during a cadastral survey", type: "advisory" },
        { name: "Αίτηση διόρθωσης πρόδηλου σφάλματος", nameEn: "Application to correct a manifest error", type: "out-of-court" },
        { name: "Άρση προσημείωσης υποθήκης από πιστοποιημένο δικηγόρο", nameEn: "Removal of a mortgage prenotation by a certified lawyer", type: "out-of-court" },
        { name: "Διόρθωση εγγραφής «αγνώστου ιδιοκτήτη»", nameEn: "Correcting an \"unknown owner\" registration", type: "mixed" },
        { name: "Αγωγή διόρθωσης ανακριβούς πρώτης κτηματολογικής εγγραφής", nameEn: "Action to correct an inaccurate initial cadastral entry", type: "litigation" },
      ],
      processNote: [
        "Η δήλωση ιδιοκτησίας κατά την κτηματογράφηση υπόκειται σε αυστηρές προθεσμίες που ορίζει το αρμόδιο Κτηματολογικό Γραφείο — η καθυστέρηση μπορεί να δημιουργήσει σοβαρές δυσκολίες στην απόδειξη κυριότητας αργότερα.",
        "Ορισμένες διορθώσεις (π.χ. πρόδηλο σφάλμα) γίνονται διοικητικά με αίτηση· άλλες, όταν αμφισβητείται ουσιαστικά η κυριότητα, απαιτούν δικαστική οδό — δείτε τη σελίδα Ιδιοκτησιακές Διαφορές & Οριζόντια Ιδιοκτησία.",
      ],
      processNoteEn: [
        "Declaring ownership during a cadastral survey is subject to strict deadlines set by the competent Cadastre Office — delay can create serious difficulties in proving ownership later.",
        "Some corrections (e.g. a manifest error) are handled administratively by application; others, where ownership is substantively disputed, require the court route — see the Ownership Disputes & Horizontal Property page.",
      ],
      firstMeeting: [
        "Κτηματολογικό φύλλο και απόσπασμα διαγράμματος του ακινήτου",
        "Τίτλοι κτήσης (συμβόλαια, κληρονομητήρια)",
        "Τυχόν ειδοποίηση ή έγγραφο από το Κτηματολογικό Γραφείο",
      ],
      firstMeetingEn: [
        "The property's cadastral sheet and diagram excerpt",
        "Title deeds (deeds of purchase, certificates of inheritance)",
        "Any notice or document received from the Cadastre Office",
      ],
      relatedLinks: [{ label: "Ιδιοκτησιακές Διαφορές & Οριζόντια Ιδιοκτησία", href: "/akinita/idioktisiakes-diafores-orizontia-idioktisia" }],
      relatedLinksEn: [{ label: "Ownership Disputes & Horizontal Property", href: "/en/real-estate/ownership-disputes-horizontal-property" }],
    },
    {
      slug: "misthoseis-akiniton",
      slugEn: "property-leases",
      title: "Μισθώσεις Ακινήτων",
      titleEn: "Property Leases",
      seoTitle: "Σύνταξη Μισθωτηρίου, Επαγγελματική Μίσθωση & Απόδοση Μισθίου",
      seoTitleEn: "Drafting Leases, Commercial Leases & Recovering Leased Premises",
      metaDescription:
        "Σύνταξη και διαπραγμάτευση μίσθωσης κατοικίας και επαγγελματικού ακινήτου, διαταγή και αγωγή απόδοσης μισθίου, ασφαλιστικά μέτρα και αξίωση αποζημίωσης χρήσης.",
      metaDescriptionEn:
        "Drafting and negotiating residential and commercial leases, orders and actions for restitution of leased premises, interim relief and use-and-occupation compensation claims.",
      cardBlurb: "Σύνταξη μισθωτηρίων και δικαστική απόδοση μισθίου.",
      cardBlurbEn: "Drafting leases and recovering leased premises through the courts.",
      image: "/images/practice/property-leases.jpg",
      intro: [
        "Καλύπτει τη σύνταξη και τη διαπραγμάτευση μισθωτηρίων για κατοικίες και επαγγελματικά ακίνητα, καθώς και τις περιπτώσεις όπου χρειάζεται δικαστική παρέμβαση για την απόδοση ενός μισθίου ή την είσπραξη οφειλόμενων μισθωμάτων.",
      ],
      introEn: [
        "Covers drafting and negotiating leases for homes and commercial premises, as well as cases where court intervention is needed to recover leased premises or collect unpaid rent.",
      ],
      services: [
        { name: "Σύνταξη και διαπραγμάτευση μίσθωσης κατοικίας", nameEn: "Drafting and negotiating a residential lease", type: "advisory" },
        { name: "Σύνταξη και διαπραγμάτευση επαγγελματικής μίσθωσης", nameEn: "Drafting and negotiating a commercial lease", type: "advisory" },
        { name: "Εξώδικη όχληση και καταγγελία μίσθωσης", nameEn: "Extrajudicial notice and termination of a lease", type: "out-of-court" },
        { name: "Διαταγή απόδοσης μισθίου λόγω λήξης ή δυστροπίας", nameEn: "Order for restitution of leased premises on expiry or non-payment", type: "litigation" },
        { name: "Αγωγή απόδοσης μισθίου και οφειλόμενων μισθωμάτων", nameEn: "Action for restitution of leased premises and unpaid rent", type: "litigation" },
        { name: "Ασφαλιστικά μέτρα απόδοσης μισθίου και αξίωση αποζημίωσης χρήσης", nameEn: "Interim relief for recovery of premises and use-and-occupation compensation claim", type: "litigation" },
      ],
      processNote: [
        "Πριν από κάθε αγωγή προηγείται συνήθως εξώδικη όχληση προς τον μισθωτή ή τον εκμισθωτή — δίνει στην άλλη πλευρά την ευκαιρία να συμμορφωθεί και μπορεί να αποτρέψει τη δικαστική διαδικασία.",
        "Η διαταγή απόδοσης μισθίου είναι ταχύτερη οδός από την τακτική αγωγή όταν η οφειλή ή η λήξη της μίσθωσης αποδεικνύεται εγγράφως.",
      ],
      processNoteEn: [
        "An extrajudicial notice to the tenant or landlord usually precedes any court action — it gives the other side a chance to comply and can avoid litigation.",
        "An order for restitution of leased premises is faster than an ordinary action when the debt or the end of the lease is evidenced in writing.",
      ],
      firstMeeting: [
        "Το υφιστάμενο μισθωτήριο και τυχόν τροποποιήσεις του",
        "Αποδείξεις καταβολής ή μη καταβολής μισθωμάτων",
        "Αλληλογραφία με τον μισθωτή/εκμισθωτή σχετικά με το ζήτημα",
      ],
      firstMeetingEn: [
        "The existing lease and any amendments to it",
        "Evidence of rent paid or unpaid",
        "Correspondence with the tenant/landlord regarding the matter",
      ],
    },
    {
      slug: "idioktisiakes-diafores-orizontia-idioktisia",
      slugEn: "ownership-disputes-horizontal-property",
      title: "Ιδιοκτησιακές Διαφορές & Οριζόντια Ιδιοκτησία",
      titleEn: "Ownership Disputes & Horizontal Property",
      seoTitle: "Διεκδικητική Αγωγή, Χρησικτησία & Κανονισμός Πολυκατοικίας",
      seoTitleEn: "Ownership Actions, Adverse Possession & Condominium Regulations",
      metaDescription:
        "Διεκδικητική και αναγνωριστική αγωγή κυριότητας, προστασία νομής, χρησικτησία, δικαστική διανομή ακινήτου, σύσταση οριζόντιας ιδιοκτησίας και κανονισμού πολυκατοικίας.",
      metaDescriptionEn:
        "Actions to recover or declare ownership, protection of possession, adverse possession, judicial partition, setting up horizontal property and condominium regulations.",
      cardBlurb: "Αμφισβητούμενη κυριότητα, νομή, χρησικτησία και ζητήματα πολυκατοικίας.",
      cardBlurbEn: "Disputed ownership, possession, adverse possession and condominium matters.",
      image: "/images/practice/ownership-disputes.jpg",
      intro: [
        "Η σελίδα αυτή αφορά διαφορές γύρω από την κυριότητα ή τη νομή ενός ακινήτου, καθώς και τη σύσταση και λειτουργία οριζόντιας ιδιοκτησίας σε πολυκατοικίες. Οι ιδιοκτησιακές διαφορές κρίνονται κατά κύριο λόγο δικαστικά, καθώς εμπλέκουν αντικρουόμενα δικαιώματα μεταξύ μερών.",
      ],
      introEn: [
        "This page concerns disputes around the ownership or possession of a property, as well as the establishment and operation of horizontal property in condominiums. Ownership disputes are mainly decided in court, since they involve conflicting rights between parties.",
      ],
      services: [
        { name: "Σύσταση οριζόντιας/κάθετης ιδιοκτησίας και κανονισμού πολυκατοικίας", nameEn: "Setting up horizontal/vertical property division and building regulations", type: "advisory" },
        { name: "Σύσταση πραγματικής δουλείας, επικαρπίας ή οίκησης", nameEn: "Creating a real servitude, usufruct or right of habitation", type: "advisory" },
        { name: "Εξώδικη συμβολαιογραφική διανομή και λύση κοινωνίας", nameEn: "Out-of-court notarial partition and dissolution of co-ownership", type: "out-of-court" },
        { name: "Διεκδικητική αγωγή κυριότητας", nameEn: "Rei vindicatio – action for recovery of ownership", type: "litigation" },
        { name: "Αναγνωριστική αγωγή κυριότητας", nameEn: "Declaratory action establishing ownership", type: "litigation" },
        { name: "Αρνητική αγωγή κατά προσβολής κυριότητας", nameEn: "Negatory action against interference with ownership", type: "litigation" },
        { name: "Αγωγή και ασφαλιστικά μέτρα προστασίας της νομής", nameEn: "Action and interim measures protecting possession", type: "litigation" },
        { name: "Αναγνώριση κυριότητας με τακτική ή έκτακτη χρησικτησία", nameEn: "Establishing ownership by ordinary or extraordinary adverse possession", type: "litigation" },
        { name: "Δικαστική διανομή κοινού ακινήτου", nameEn: "Judicial partition of jointly-owned property", type: "litigation" },
      ],
      processNote: [
        "Όταν υπάρχει άμεσος κίνδυνος (π.χ. επικείμενη παρέμβαση τρίτου στο ακίνητο), μπορεί να χρειαστεί προσωρινή δικαστική προστασία μέσω ασφαλιστικών μέτρων, πριν από την εκδίκαση της κύριας υπόθεσης.",
        "Ο κανονισμός πολυκατοικίας ρυθμίζει τη χρήση των κοινόχρηστων χώρων και τα ποσοστά συμμετοχής κάθε διηρημένης ιδιοκτησίας στις δαπάνες — αξίζει να συνταχθεί προσεκτικά εξαρχής, καθώς η μεταγενέστερη τροποποίησή του απαιτεί συνήθως ομοφωνία.",
      ],
      processNoteEn: [
        "When there is an immediate risk (e.g. an imminent third-party interference with the property), temporary court protection through interim measures may be needed before the main case is heard.",
        "A condominium regulation governs use of common areas and each unit's share of expenses — it's worth drafting carefully from the outset, since amending it later usually requires unanimous agreement.",
      ],
      firstMeeting: [
        "Τίτλοι κτήσης του ακινήτου (συμβόλαια, κληρονομητήρια)",
        "Κτηματολογικό φύλλο και απόσπασμα διαγράμματος, αν υπάρχουν",
        "Οποιαδήποτε έγγραφα τεκμηριώνουν τη χρήση/νομή του ακινήτου διαχρονικά",
        "Στοιχεία επικοινωνίας των λοιπών εμπλεκόμενων μερών",
      ],
      firstMeetingEn: [
        "Title documents for the property (deeds, certificates of inheritance)",
        "Cadastral sheet and diagram excerpt, if available",
        "Any documents evidencing use/possession of the property over time",
        "Contact details of the other parties involved",
      ],
    },
  ],
};
