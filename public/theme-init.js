// Runs in <head> BEFORE the page is drawn, so there is no flash of the wrong theme.
// It's a separate file (not inline) so a strict Content Security Policy can allow it.
// Same rules as src/shared/composables/useTheme.ts; keep the storage key in sync.
;(function () {
  var saved = null
  try {
    saved = localStorage.getItem('myne-theme')
  } catch {
    // Storage blocked: fall through to the system setting.
  }
  var prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches
  var theme = saved === 'light' || saved === 'dark' ? saved : prefersLight ? 'light' : 'dark'
  document.documentElement.dataset.theme = theme
})()
