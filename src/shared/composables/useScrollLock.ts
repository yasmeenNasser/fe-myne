// useScrollLock: stop the page behind an open menu or sheet from scrolling.
// Used by AppHeader (mobile menu) and ChatPanel.
// Several things can lock at once (menu + chat), so we count locks and only unlock
// the page when the last one is released.

import { onBeforeUnmount, watch, type Ref } from 'vue'

let activeLocks = 0

function lockPage(): void {
  activeLocks += 1
  if (activeLocks > 1) return

  // Hiding the scrollbar makes the page wider and everything jumps sideways.
  // Padding the size of the scrollbar keeps the layout still.
  const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
  document.body.style.overflow = 'hidden'
  if (scrollbarWidth > 0) document.body.style.paddingInlineEnd = `${scrollbarWidth}px`
}

function unlockPage(): void {
  activeLocks = Math.max(0, activeLocks - 1)
  if (activeLocks > 0) return

  document.body.style.overflow = ''
  document.body.style.paddingInlineEnd = ''
}

export function useScrollLock(isLocked: Ref<boolean>): void {
  // Remember whether THIS caller holds a lock, so it never releases someone else's.
  let holdsLock = false

  function update(shouldLock: boolean): void {
    if (shouldLock && !holdsLock) {
      holdsLock = true
      lockPage()
    } else if (!shouldLock && holdsLock) {
      holdsLock = false
      unlockPage()
    }
  }

  watch(isLocked, update, { immediate: true })
  onBeforeUnmount(() => update(false))
}
