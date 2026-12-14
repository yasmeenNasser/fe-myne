// useActiveSection: tells you which page section is on screen right now, so the header can
// highlight its nav link. Used by AppHeader.
//
// It uses IntersectionObserver: a browser API that calls us back when an element enters or
// leaves an area of the screen. Much cheaper than checking positions on every scroll event.

import { nextTick, onBeforeUnmount, onMounted, readonly, ref, watch, type Ref } from 'vue'
import type { WatchSource } from 'vue'
import { getHeaderHeight } from '@/shared/utils/scroll'

/**
 * The "reading band": from just under the sticky header down to 40% of the screen height.
 * A section counts as active while any part of it is inside this band.
 * -60% on the bottom cuts the lower 60% of the screen out of the band.
 */
const BAND_BOTTOM_CUT = '-60%'

export function useActiveSection(
  /** Section ids to watch, in page order, without "#". */
  ids: readonly string[],
  /** Optional: re-scan for the sections when this changes (e.g. the route), since pages swap. */
  rescanOn?: WatchSource<unknown>,
): { activeId: Readonly<Ref<string | null>> } {
  const activeId = ref<string | null>(null)
  const sectionsInBand = new Set<string>()
  let observer: IntersectionObserver | null = null

  // When two sections touch the band, the higher one (earlier in page order) wins.
  function pickActive(): void {
    activeId.value = ids.find((id) => sectionsInBand.has(id)) ?? null
  }

  function observeSections(): void {
    observer?.disconnect()
    sectionsInBand.clear()
    activeId.value = null

    // Older browsers and test environments may not have it: then nothing is highlighted.
    if (typeof IntersectionObserver === 'undefined') return

    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            sectionsInBand.add(entry.target.id)
          } else {
            sectionsInBand.delete(entry.target.id)
          }
        }
        pickActive()
      },
      { rootMargin: `-${getHeaderHeight()}px 0px ${BAND_BOTTOM_CUT} 0px` },
    )

    for (const id of ids) {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    }
  }

  onMounted(observeSections)

  if (rescanOn) {
    // Wait for the new page to render before looking for its sections.
    watch(rescanOn, () => nextTick(observeSections))
  }

  onBeforeUnmount(() => observer?.disconnect())

  return { activeId: readonly(activeId) }
}
