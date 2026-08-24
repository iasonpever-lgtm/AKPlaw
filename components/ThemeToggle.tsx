"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";

function getInitialTheme(): Theme {
  if (typeof document === "undefined") return "light";
  const attr = document.documentElement.getAttribute("data-theme");
  if (attr === "dark" || attr === "light") return attr;
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export default function ThemeToggle({ labels }: { labels?: { light: string; dark: string } }) {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    setTheme(getInitialTheme());
  }, []);

  function toggle() {
    const next: Theme = (theme ?? getInitialTheme()) === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("akp-theme", next);
    } catch {
      // storage unavailable — theme still applies for this page view
    }
  }

  const isDark = theme === "dark";
  const lightLabel = labels?.light ?? "Φωτεινό θέμα";
  const darkLabel = labels?.dark ?? "Σκοτεινό θέμα";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={isDark}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-accent-soft text-ink hover:bg-bg-alt transition-colors"
      title={isDark ? lightLabel : darkLabel}
    >
      <span aria-hidden="true">{isDark ? "☀" : "☾"}</span>
      <span className="sr-only">{isDark ? lightLabel : darkLabel}</span>
    </button>
  );
}
