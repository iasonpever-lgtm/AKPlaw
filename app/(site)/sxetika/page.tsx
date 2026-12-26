import { redirect } from "next/navigation";

// "Σχετικά με εμένα" no longer exists as its own page (2026-12-26 request —
// a standalone nav item for it added no value). Its content now lives on
// the Επικοινωνία page, above the contact form. This redirect keeps any old
// links/bookmarks to /sxetika working instead of 404ing.
export default function SxetikaRedirect() {
  redirect("/epikoinonia");
}
