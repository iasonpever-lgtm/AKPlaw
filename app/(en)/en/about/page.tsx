import { redirect } from "next/navigation";

// "About Me" no longer exists as its own page (2026-12-26 request — kept in
// step with the Greek site). Its content now lives on the Contact page,
// above the contact form. This redirect keeps any old links/bookmarks to
// /en/about working instead of 404ing.
export default function AboutRedirectEn() {
  redirect("/en/contact");
}
