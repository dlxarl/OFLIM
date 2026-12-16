/**
 * OFLIM Theme Manager: light / dark appearance.
 * Loaded synchronously in <head> so the right palette is applied before first paint.
 * - Always follows the OS appearance (there is no in-app theme switch).
 * - In Electron it also syncs the native window chrome (background, Windows caption buttons).
 */

(function () {
  const root = document.documentElement;
  const media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  // Drop a choice saved by the former in-app theme toggle
  try { localStorage.removeItem('oflim-theme'); } catch (e) { /* storage unavailable */ }

  function resolveTheme() {
    return media && media.matches ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    root.dataset.theme = theme;
    root.style.colorScheme = theme;

    if (window.electronAPI && typeof window.electronAPI.setTheme === 'function') {
      window.electronAPI.setTheme(theme);
    }
  }

  applyTheme(resolveTheme());

  if (media && media.addEventListener) {
    media.addEventListener('change', () => {
      root.classList.add('theme-switching');
      applyTheme(resolveTheme());
      setTimeout(() => root.classList.remove('theme-switching'), 320);
    });
  }
})();
