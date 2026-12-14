// useFocusTrap: while something like a menu or dialog is open, keep keyboard focus inside it.
// Used by AppHeader (mobile menu) and ChatPanel.
//
// While `isActive` is true:
//   - focus moves into the container (the first focusable element, or `initialFocus`)
//   - Tab / Shift+Tab wrap around inside the container instead of escaping to the page behind
//   - Escape calls `onEscape` (usually your close function)
// When it becomes false, focus goes back to `returnFocus`, or else to whatever was focused before.

import { nextTick, onBeforeUnmount, watch, type Ref } from 'vue'

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',')

export interface FocusTrapOptions {
  /** Which element gets focus on open. Defaults to the first focusable element. */
  initialFocus?: () => HTMLElement | null | undefined
  /** Called when Escape is pressed while the trap is active. */
  onEscape?: () => void
  /**
   * Where focus goes on close. Defaults to whatever was focused before opening, but that's not
   * always the opener: Safari doesn't focus a button when you click it.
   */
  returnFocus?: () => HTMLElement | null | undefined
}

// Skip elements hidden with CSS (e.g. desktop-only links inside the header on a phone).
// checkVisibility() is a newer browser API; where it's missing we assume visible.
function isVisible(element: HTMLElement): boolean {
  return typeof element.checkVisibility === 'function' ? element.checkVisibility() : true
}

export function useFocusTrap(
  container: Ref<HTMLElement | null>,
  isActive: Ref<boolean>,
  options: FocusTrapOptions = {},
): void {
  let focusBeforeOpen: HTMLElement | null = null

  function getFocusableElements(): HTMLElement[] {
    if (!container.value) return []
    const candidates = container.value.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
    return Array.from(candidates).filter(isVisible)
  }

  function handleKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      options.onEscape?.()
      return
    }
    if (event.key !== 'Tab') return

    const focusable = getFocusableElements()
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (!first || !last) {
      event.preventDefault()
      return
    }

    const current = document.activeElement
    const focusIsOutside = !container.value?.contains(current)

    if (event.shiftKey && (current === first || focusIsOutside)) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && (current === last || focusIsOutside)) {
      event.preventDefault()
      first.focus()
    }
  }

  async function activate(): Promise<void> {
    focusBeforeOpen = document.activeElement instanceof HTMLElement ? document.activeElement : null
    document.addEventListener('keydown', handleKeydown)
    await nextTick()
    const target = options.initialFocus?.() ?? getFocusableElements()[0]
    target?.focus()
  }

  async function deactivate(): Promise<void> {
    document.removeEventListener('keydown', handleKeydown)
    const returnTarget = options.returnFocus?.() ?? focusBeforeOpen
    focusBeforeOpen = null
    // The button we return to may have been hidden with v-show while open. v-show only
    // un-hides it at the very end of Vue's update, and browsers refuse to focus hidden
    // elements, so wait for that update to finish first.
    await nextTick()
    // Only return focus if that element is still on the page.
    if (returnTarget?.isConnected) returnTarget.focus()
  }

  // flush: 'post' = run after Vue has updated the DOM, so the container (and the button we
  // return focus to) are already visible.
  watch(isActive, (active) => (active ? activate() : deactivate()), { flush: 'post' })

  onBeforeUnmount(() => document.removeEventListener('keydown', handleKeydown))
}
