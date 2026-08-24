// Inline, render-blocking script that applies a saved theme preference to
// <html data-theme="..."> before first paint, avoiding a flash of the wrong
// theme. Falls back silently to the OS/media-query default (handled in CSS)
// when nothing is stored or storage is unavailable.
const THEME_SCRIPT = `
(function () {
  try {
    var stored = localStorage.getItem("akp-theme");
    if (stored === "light" || stored === "dark") {
      document.documentElement.setAttribute("data-theme", stored);
    }
  } catch (e) {}
})();
`;

export default function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />;
}
