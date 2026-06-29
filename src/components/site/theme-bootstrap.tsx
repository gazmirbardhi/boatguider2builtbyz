import * as React from "react";

/**
 * ThemeBootstrapScript — inline script injected into <head> BEFORE first paint.
 * Reads localStorage `theme` and applies the `dark` class to <html> to prevent
 * the flash-of-incorrect-theme (FOIT) on cold loads. No React hydration needed.
 *
 * Inline + dangerouslySetInnerHTML is the canonical Next.js pattern for this.
 */
export function ThemeBootstrapScript() {
  const code = `
(function() {
  try {
    var stored = localStorage.getItem('theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var isDark = stored ? stored === 'dark' : prefersDark;
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
  } catch (e) {}
})();
`;
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
