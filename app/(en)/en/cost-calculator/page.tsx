import { redirect } from "next/navigation";

// "Cost Calculator" no longer exists as its own page (2026-12-26 follow-up
// request, kept in step with the Greek site) — it now sits inside the
// Contact page, between the About block and Book an Appointment. This
// redirect keeps any old links/bookmarks working and jumps straight to it.
export default function CostCalculatorRedirectEn() {
  redirect("/en/contact#cost-calculator");
}
