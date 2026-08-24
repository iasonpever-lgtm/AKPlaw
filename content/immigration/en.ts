import type { Pillar } from "../types";

// English-language Immigration content — a genuine translation, not a
// machine-translated stub. Kept in lockstep with el.ts; see
// content/immigration/index.ts for the slug map used by the language switcher.
export const immigrationEn: Pillar = {
  slug: "immigration",
  title: "Immigration",
  seoTitle: "Immigration Lawyer Greece — Residence Permits, Asylum",
  metaDescription:
    "We help clients with residence permits, the Golden Visa, naturalisation, asylum applications and family reunification, and with appeals against refusals. Also available in Greek.",
  tagline: "Residence permits, citizenship, asylum and appeals",
  intro: [
    "We help clients with immigration-law matters — from residence permits and the Golden Visa investor programme, to asylum applications and family reunification. This is a newer area of our practice, and we bring the same attention to detail and process explanation to it that we apply to every matter we handle.",
    "Because many clients in this area do not read Greek, all content in this section is also available in Greek — use the language switch in the top right.",
  ],
  subPages: [
    {
      slug: "residence-permits",
      title: "Residence Permits & Status",
      seoTitle: "Work Permits, Golden Visa & Digital Nomad Status in Greece",
      metaDescription:
        "Work-based residence permit issue and renewal, investor residence permit (Golden Visa), digital nomad permits, long-term resident status, EU citizen family member residence cards.",
      cardBlurb: "Work permits, Golden Visa, digital nomad and long-term residence status.",
      intro: [
        "For anyone who needs a residence permit in Greece for work, investment, remote work, or as a family member of an EU citizen, as well as those who qualify for long-term status.",
      ],
      services: [
        { name: "Work-based residence permit issue and renewal", type: "advisory" },
        { name: "Investor residence permit (Golden Visa)", type: "advisory" },
        { name: "Digital nomad and financially independent person permits", type: "advisory" },
        { name: "Long-term resident status and ten-year permit", type: "advisory" },
        { name: "EU citizen registration and family member residence card", type: "advisory" },
      ],
      processNote: [
        "Each permit category has its own documentation requirements (employment relationship, investment criteria, income). The relevant authority and the required file are discussed in detail at the initial consultation, based on your specific category.",
      ],
      firstMeeting: [
        "Passport and any existing residence permit",
        "Documents supporting the basis for residence (employment contract, proof of investment, income)",
        "Family member details, if the application concerns them",
      ],
    },
    {
      slug: "citizenship-asylum",
      title: "Citizenship, Asylum & Family Reunification",
      seoTitle: "Naturalisation, Asylum Applications & Family Reunification",
      metaDescription:
        "Naturalisation application, citizenship by birth or schooling in Greece, representation of asylum applicants, asylum appeals, family reunification applications and appeals.",
      cardBlurb: "Naturalisation, the asylum process, and reunification with family members.",
      intro: [
        "Covers acquiring Greek citizenship, representation in asylum proceedings, and reunification with family members abroad. These matters carry significant deadlines and documentation requirements, where early preparation of the file makes a real difference.",
      ],
      services: [
        { name: "Naturalisation application", type: "advisory" },
        { name: "Citizenship by birth or schooling in Greece", type: "advisory" },
        { name: "Representation of an asylum applicant at first instance", type: "advisory" },
        { name: "Asylum appeal to the Independent Appeals Committee", type: "litigation" },
        { name: "Family reunification application and appeal", type: "mixed" },
      ],
      processNote: [
        "The asylum process has strict deadlines at every stage — from lodging the application to filing an appeal. We recommend seeking legal assistance as early as possible.",
      ],
      firstMeeting: [
        "Travel documents and any existing permit/status",
        "Documents evidencing ties to Greece (schooling, residence) or to family members",
        "Any prior correspondence with the relevant authorities",
      ],
    },
    {
      slug: "appeals-detention",
      title: "Immigration Appeals & Detention",
      seoTitle: "Annulment Applications & Detention Objections",
      metaDescription:
        "Annulment application against a permit refusal or appeals decision, and objections against detention and a return decision.",
      cardBlurb: "Challenging negative decisions and addressing detention.",
      intro: [
        "For cases where an application has been refused, or a detention or return decision has been issued, and the decision needs to be challenged in court within a specific deadline.",
      ],
      services: [
        { name: "Annulment application against a permit refusal or appeals decision", type: "litigation" },
        { name: "Objections against detention and a return decision", type: "litigation" },
      ],
      processNote: [
        "Deadlines in these matters are short and strict — contacting us as soon as you receive a refusal, detention, or return decision is critical.",
      ],
      firstMeeting: [
        "The refusal decision or the detention/return decision, with its notification date",
        "Passport and any prior documents from your file",
      ],
    },
  ],
};
