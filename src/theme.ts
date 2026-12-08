export const THEME_STORAGE_KEY = 'theme';
export const themes = ['light', 'dark'] as const;
export type Theme = (typeof themes)[number];

/**
 * Runs in <head> before first paint, so the page never flashes the wrong theme.
 * Uses the saved choice, else the OS preference. Kept as a string because it must run
 * before React loads.
 */
export const themeInitScript = `(function () {
  try {
    var t = localStorage.getItem('${THEME_STORAGE_KEY}');
    if (t !== 'light' && t !== 'dark') {
      t = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    document.documentElement.dataset.theme = t;
  } catch (e) {
    document.documentElement.dataset.theme = 'light';
  }
})();`;
