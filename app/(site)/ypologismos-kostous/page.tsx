import { redirect } from "next/navigation";

// "Υπολογισμός Κόστους" no longer exists as its own page (2026-12-26
// follow-up request) — it now sits inside the Επικοινωνία page, between the
// About block and Κλείστε Ραντεβού. This redirect keeps any old
// links/bookmarks to /ypologismos-kostous working and jumps straight to it.
export default function CostCalculatorRedirect() {
  redirect("/epikoinonia#ypologismos-kostous");
}
