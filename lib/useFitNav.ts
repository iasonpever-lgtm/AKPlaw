"use client";

import { useCallback, useEffect, useRef } from "react";

// Keeps the desktop top-level nav on a single line by uniformly shrinking all
// nav text (never wrapping) down to a readable floor, driven by one CSS
// custom property (`--nav-scale`) set on the nav <ul>.
//
// The nav also uses shorter top-level labels on desktop (NavItem.short) and
// drops the header CTA below ~1400px (Header.tsx) so the labels never have to
// shrink past the 0.82 floor (~13px). A wrap-to-two-lines fallback was tried
// on the review mirrors and explicitly rejected.
//
// Algorithm: measure the nav's available width (clientWidth) against its true
// content width (sum of the shrink-0 children + gaps, since a flex row with
// overflow:visible never grows scrollWidth); if content overflows, set
//   scale = max(0.82, min(1, (available / needed) * 0.98))
// otherwise leave it at 1. Runs on mount, on debounced resize (~100ms), and
// again once web fonts finish loading (document.fonts.ready).
export function useFitNav<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);

  const fit = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    // Measure at full size first so the children report their natural widths.
    el.style.setProperty("--nav-scale", "1");
    const available = el.clientWidth;
    // A flex row with overflow:visible does not grow scrollWidth past
    // clientWidth, so sum the children (shrink-0, so each is its natural
    // width) plus the gaps to get the true content width.
    const kids = Array.from(el.children) as HTMLElement[];
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    let needed = gap * Math.max(0, kids.length - 1);
    for (const k of kids) needed += k.getBoundingClientRect().width;
    if (needed > available && available > 0) {
      // Floor at 0.82 so the smallest the text gets is ~13px — readable.
      // Below that width the header CTA drops out (see Header.tsx) to give
      // the nav back ~190px rather than shrinking the labels further.
      const scale = Math.max(0.82, Math.min(1, (available / needed) * 0.98));
      el.style.setProperty("--nav-scale", String(scale));
    }
  }, []);

  useEffect(() => {
    fit();

    let timer: ReturnType<typeof setTimeout> | null = null;
    const onResize = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(fit, 100);
    };
    window.addEventListener("resize", onResize);

    // Re-measure once the real fonts are in — metrics shift from the fallback.
    if (typeof document !== "undefined" && "fonts" in document) {
      document.fonts.ready.then(fit).catch(() => {});
    }

    return () => {
      window.removeEventListener("resize", onResize);
      if (timer) clearTimeout(timer);
    };
  }, [fit]);

  return ref;
}
