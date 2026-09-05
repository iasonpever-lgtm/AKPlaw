import type { Pillar } from "../types";

// Δίκαιο Αλλοδαπών — folded into the unified Pillar model (2026-09 reviewed
// taxonomy). It was previously a separate el/en module with its own routes;
// now that the whole site is bilingual it uses the standard *En mirror
// fields and the shared [pillar]/[subpage] routes. Trimmed to the 3 approved
// sub-items: residence permits / citizenship / family reunification. The
// former asylum, appeals-against-rejection and detention pages were removed
// per the lawyer's note. Golden Visa is now its own top-level section.
export const immigration: Pillar = {
  slug: "dikaio-allodapon",
  slugEn: "immigration-law",
  title: "Δίκαιο Αλλοδαπών",
  titleEn: "Immigration Law",
  seoTitle: "Δικηγόρος Δικαίου Αλλοδαπών — Άδειες Διαμονής, Ιθαγένεια",
  seoTitleEn: "Immigration Lawyer — Residence Permits, Citizenship",
  metaDescription:
    "Έκδοση και ανανέωση αδειών διαμονής, απόκτηση ελληνικής ιθαγένειας και οικογενειακή επανένωση. Το περιεχόμενο είναι διαθέσιμο και στα Αγγλικά.",
  metaDescriptionEn:
    "Issuance and renewal of residence permits, acquisition of Greek citizenship, and family reunification. Content is available in English.",
  tagline: "Άδειες διαμονής, ιθαγένεια και οικογενειακή επανένωση",
  taglineEn: "Residence permits, citizenship and family reunification",
  intro: [
    "Ο τομέας του Δικαίου Αλλοδαπών καλύπτει την έκδοση και ανανέωση αδειών διαμονής, την απόκτηση ελληνικής ιθαγένειας και την οικογενειακή επανένωση. Πρόκειται για έναν τομέα που εξυπηρετώ σχετικά πρόσφατα στο πλαίσιο της δικηγορικής μου δραστηριότητας, και τον προσεγγίζω με την ίδια προσοχή στη λεπτομέρεια και την επεξήγηση της διαδικασίας που εφαρμόζω σε κάθε υπόθεση.",
    "Επειδή αρκετοί άνθρωποι σε αυτόν τον τομέα δεν διαβάζουν Ελληνικά, όλο το περιεχόμενο είναι διαθέσιμο και στα Αγγλικά — χρησιμοποιήστε την εναλλαγή γλώσσας στην πλοήγηση.",
  ],
  introEn: [
    "The Immigration Law area covers the issuance and renewal of residence permits, the acquisition of Greek citizenship, and family reunification. This is an area I have been serving relatively recently within my practice, and I approach it with the same attention to detail and explanation of process that I apply to every matter.",
    "Because many people in this area do not read Greek, all the content is available in English — use the language switch in the navigation.",
  ],
  subPages: [
    {
      slug: "ekdosi-ananeosi-adeion-diamonis",
      slugEn: "issuance-renewal-residence-permits",
      title: "Έκδοση & Ανανέωση Αδειών Διαμονής",
      titleEn: "Issuance & Renewal of Residence Permits",
      seoTitle: "Άδεια Διαμονής Εργασίας, Ψηφιακού Νομάδα & Επί Μακρόν Διαμένοντος",
      seoTitleEn: "Work, Digital Nomad & Long-Term Resident Permits",
      metaDescription:
        "Έκδοση και ανανέωση άδειας διαμονής για εργασία, άδειες ψηφιακού νομάδα και οικονομικά ανεξάρτητου ατόμου, καθεστώς επί μακρόν διαμένοντος, εγγραφή πολίτη ΕΕ και δελτίο διαμονής μέλους οικογένειας.",
      metaDescriptionEn:
        "Issuance and renewal of work-based residence permits, digital nomad and financially independent person permits, long-term resident status, EU citizen registration and family member residence cards.",
      cardBlurb: "Άδειες εργασίας, ψηφιακού νομάδα και καθεστώς μόνιμης διαμονής.",
      cardBlurbEn: "Work and digital nomad permits, and long-term resident status.",
      intro: [
        "Αφορά όσους χρειάζονται άδεια διαμονής στην Ελλάδα για εργασία, απομακρυσμένη εργασία ή ως μέλη οικογένειας πολίτη ΕΕ, καθώς και όσους πληρούν τις προϋποθέσεις για καθεστώς μακράς διάρκειας.",
      ],
      introEn: [
        "For anyone who needs a residence permit in Greece for work, remote work, or as a family member of an EU citizen, as well as those who meet the requirements for long-term status.",
      ],
      services: [
        { name: "Έκδοση και ανανέωση άδειας διαμονής για εργασία", nameEn: "Issuance and renewal of a work-based residence permit", type: "advisory" },
        { name: "Άδειες διαμονής ψηφιακού νομάδα και οικονομικά ανεξάρτητου ατόμου", nameEn: "Digital nomad and financially independent person permits", type: "advisory" },
        { name: "Καθεστώς επί μακρόν διαμένοντος και δεκαετής άδεια διαμονής", nameEn: "Long-term resident status and the ten-year residence permit", type: "advisory" },
        { name: "Εγγραφή πολίτη ΕΕ και δελτίο διαμονής μέλους οικογένειας", nameEn: "EU citizen registration and family member residence card", type: "advisory" },
      ],
      processNote: [
        "Κάθε κατηγορία άδειας έχει τις δικές της προϋποθέσεις τεκμηρίωσης (εργοδοτικές σχέσεις, εισόδημα, ασφάλιση). Η αρμόδια υπηρεσία και ο απαιτούμενος φάκελος συζητούνται αναλυτικά στην αρχική συνάντηση, ανάλογα με τη συγκεκριμένη κατηγορία.",
      ],
      processNoteEn: [
        "Each category of permit has its own documentation requirements (employment relationship, income, insurance). The competent authority and the required file are discussed in detail at the initial meeting, depending on the specific category.",
      ],
      firstMeeting: [
        "Διαβατήριο και τυχόν υφιστάμενη άδεια διαμονής",
        "Έγγραφα που τεκμηριώνουν τον λόγο διαμονής (σύμβαση εργασίας, εισόδημα)",
        "Στοιχεία μελών οικογένειας, αν η αίτηση τους αφορά",
      ],
      firstMeetingEn: [
        "Passport and any existing residence permit",
        "Documents evidencing the ground for residence (employment contract, income)",
        "Family member details, if the application concerns them",
      ],
      relatedLinks: [{ label: "Golden Visa", href: "/golden-visa" }],
      relatedLinksEn: [{ label: "Golden Visa", href: "/en/golden-visa" }],
    },
    {
      slug: "apoktisi-ellinikis-ithageneias",
      slugEn: "acquisition-greek-citizenship",
      title: "Απόκτηση Ελληνικής Ιθαγένειας",
      titleEn: "Acquisition of Greek Citizenship",
      seoTitle: "Πολιτογράφηση & Κτήση Ιθαγένειας λόγω Γέννησης ή Φοίτησης",
      seoTitleEn: "Naturalisation & Citizenship by Birth or Schooling in Greece",
      metaDescription:
        "Αίτηση πολιτογράφησης και κτήση ελληνικής ιθαγένειας λόγω γέννησης ή φοίτησης στην Ελλάδα — προετοιμασία φακέλου, υποβολή και παρακολούθηση της διαδικασίας.",
      metaDescriptionEn:
        "Naturalisation applications and acquisition of Greek citizenship by birth or schooling in Greece — file preparation, submission and following the process.",
      cardBlurb: "Πολιτογράφηση και κτήση ιθαγένειας λόγω δεσμών με την Ελλάδα.",
      cardBlurbEn: "Naturalisation and citizenship based on ties to Greece.",
      intro: [
        "Καλύπτει την απόκτηση ελληνικής ιθαγένειας μέσω πολιτογράφησης ή λόγω γέννησης ή φοίτησης στην Ελλάδα. Είναι διαδικασία με σημαντική τεκμηρίωση, όπου η έγκαιρη και πλήρης προετοιμασία του φακέλου κάνει τη διαφορά.",
      ],
      introEn: [
        "Covers acquiring Greek citizenship through naturalisation or by birth or schooling in Greece. It is a process with significant documentation, where preparing the file fully and in good time makes the difference.",
      ],
      services: [
        { name: "Αίτηση πολιτογράφησης", nameEn: "Naturalisation application", type: "advisory" },
        { name: "Κτήση ιθαγένειας λόγω γέννησης ή φοίτησης στην Ελλάδα", nameEn: "Citizenship by birth or schooling in Greece", type: "advisory" },
        { name: "Προετοιμασία φακέλου, υποβολή και παρακολούθηση της διαδικασίας", nameEn: "File preparation, submission and following the process", type: "advisory" },
      ],
      processNote: [
        "Η προετοιμασία των δικαιολογητικών (αποδεικτικά νόμιμης διαμονής, εισοδήματος, δεσμών με τη χώρα) απαιτεί χρόνο — καλό είναι να ξεκινά αρκετά πριν από την υποβολή.",
      ],
      processNoteEn: [
        "Preparing the supporting documents (evidence of lawful residence, income, ties to the country) takes time — it is best to start well before submission.",
      ],
      firstMeeting: [
        "Διαβατήριο και ιστορικό αδειών διαμονής",
        "Αποδεικτικά συνεχούς νόμιμης διαμονής και εισοδήματος",
        "Έγγραφα που τεκμηριώνουν τους δεσμούς με την Ελλάδα (φοίτηση, εργασία, οικογένεια)",
      ],
      firstMeetingEn: [
        "Passport and residence-permit history",
        "Evidence of continuous lawful residence and income",
        "Documents evidencing ties to Greece (schooling, work, family)",
      ],
    },
    {
      slug: "oikogeneiaki-epanenosi",
      slugEn: "family-reunification",
      title: "Οικογενειακή Επανένωση",
      titleEn: "Family Reunification",
      seoTitle: "Αίτηση & Προσφυγή Οικογενειακής Επανένωσης",
      seoTitleEn: "Family Reunification Application & Appeal",
      metaDescription:
        "Αίτηση οικογενειακής επανένωσης για μέλη οικογένειας που βρίσκονται στο εξωτερικό, καθώς και προσφυγή σε περίπτωση απόρριψης.",
      metaDescriptionEn:
        "Family reunification applications for family members abroad, as well as an appeal in the event of rejection.",
      cardBlurb: "Επανένωση με μέλη οικογένειας που βρίσκονται στο εξωτερικό.",
      cardBlurbEn: "Reunification with family members who are abroad.",
      intro: [
        "Αφορά τη διαδικασία με την οποία ένας νόμιμα διαμένων στην Ελλάδα φέρνει κοντά του μέλη της οικογένειάς του που βρίσκονται στο εξωτερικό. Η διαδικασία έχει προθεσμίες και συγκεκριμένες προϋποθέσεις εισοδήματος και στέγασης.",
      ],
      introEn: [
        "Covers the process by which someone lawfully residing in Greece brings family members who are abroad to join them. The process has deadlines and specific income and housing requirements.",
      ],
      services: [
        { name: "Αίτηση οικογενειακής επανένωσης", nameEn: "Family reunification application", type: "advisory" },
        { name: "Προσφυγή κατά απόρριψης αίτησης οικογενειακής επανένωσης", nameEn: "Appeal against rejection of a family reunification application", type: "mixed" },
      ],
      processNote: [
        "Οι προθεσμίες για την προσφυγή σε περίπτωση απόρριψης είναι σύντομες — η επικοινωνία αμέσως μετά την κοινοποίηση της απόφασης είναι σημαντική.",
      ],
      processNoteEn: [
        "The deadlines for an appeal in the event of rejection are short — contacting a lawyer immediately after the decision is served is important.",
      ],
      firstMeeting: [
        "Στοιχεία της άδειας διαμονής του συντηρούντος",
        "Πιστοποιητικά οικογενειακής κατάστασης και ταξιδιωτικά έγγραφα των μελών",
        "Αποδεικτικά εισοδήματος και κατάλληλης στέγασης",
      ],
      firstMeetingEn: [
        "Details of the sponsor's residence permit",
        "Family status certificates and travel documents for the family members",
        "Evidence of income and adequate housing",
      ],
    },
  ],
};
