// Scroll helpers shared by the router (scrollBehavior), the header and useActiveSection.
// They read the browser (CSS variables, media queries), so they only run in the browser.

/** The sticky header's height in px, read from the --header-h token (64px mobile, 72px desktop). */
export function getHeaderHeight(): number {
  const value = getComputedStyle(document.documentElement).getPropertyValue('--header-h')
  const pixels = Number.parseFloat(value)
  return Number.isNaN(pixels) ? 0 : pixels
}

/** True when the person asked their OS for less motion: we then jump instead of smooth-scrolling. */
export function prefersReducedMotion(): boolean {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
}

/** 'smooth' normally, 'auto' (an instant jump) with reduced motion. */
export function getScrollBehavior(): ScrollBehavior {
  return prefersReducedMotion() ? 'auto' : 'smooth'
}

/**
 * Scrolls to a section by its "#hash".
 * Needed when the URL already has that hash: the router ignores a link to the page you're
 * already on, so clicking "Work" twice would otherwise do nothing.
 * scrollIntoView respects the scroll-margin-top set in base.css, so the header never covers it.
 */
export function scrollToSection(hash: string): void {
  const element = document.getElementById(hash.replace('#', ''))
  element?.scrollIntoView({ behavior: getScrollBehavior(), block: 'start' })
}
