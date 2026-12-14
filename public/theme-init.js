// Runs in <head> BEFORE the page is drawn, so there is no flash of the wrong theme.
// It's a separate file (not inline) so a strict Content Security Policy can allow it.
// Same rule as src/shared/composables/useTheme.ts: the saved choice, otherwise dark.
// The OS setting is deliberately ignored.
// The key must equal THEME_STORAGE_KEY in src/shared/config/site.ts (a test checks this).
;(function () {
  var saved = null
  try {
    saved = localStorage.getItem('myne-theme')
  } catch {
    // Storage blocked: fall through to the default.
  }
  document.documentElement.dataset.theme = saved === 'light' ? 'light' : 'dark'
})()
