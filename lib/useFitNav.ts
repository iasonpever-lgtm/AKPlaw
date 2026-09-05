"use client";

import { useCallback, useEffect, useRef } from "react";

// Keeps the desktop top-level nav on a single line by uniformly shrinking all
// nav text (never wrapping) down to a 0.6x floor, driven by one CSS custom
// property (`--nav-scale`) set on the nav <ul>.
//
// Deliberate, provisional choice pending the lawyer's input: a wrap-to-two-
// lines fallback was tried on the review mirrors and explicitly rejected as
// "even more ugly". At the 0.6x floor the text is legible but tight. Options
// for improving this later, none yet chosen:
//   - shorten the two longest labels ("Οικογενειακό & Κληρονομικό Δίκαιο",
//     "Εταιρικό & Εμπορικό Δίκαιο")
//   - move 1–2 lower-traffic items into a "More" overflow menu
//   - accept the current shrink behaviour as final
//   - split the header into two rows (logo row + full-size nav row below)
// Do not redesign this without her input.
//
// Algorithm (matches the vanilla-JS version validated on the static mirror):
// measure the nav's available width (clientWidth) against its natural content
// width (scrollWidth); if content overflows, set
//   scale = max(0.6, min(1, (available / needed) * 0.97))
// otherwise reset to 1. Runs on mount, on debounced resize (~100ms), and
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
      const scale = Math.max(0.6, Math.min(1, (available / needed) * 0.97));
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
