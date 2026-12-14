// Decides where the page scrolls after every navigation. Used by router.ts.
// Kept in its own file so it can be unit-tested without a real browser.

import { START_LOCATION, type RouterScrollBehavior } from 'vue-router'
import { getHeaderHeight, getScrollBehavior } from '@/shared/utils/scroll'

export const scrollBehavior: RouterScrollBehavior = (to, from, savedPosition) => {
  // 1. Back/forward buttons: the browser remembered where you were, so go back there.
  if (savedPosition) return savedPosition

  // 2. A link with a #hash (e.g. /#work): scroll to that section, stopping below the sticky
  //    header. On the very first page load (a shared /#experience link) we jump straight there;
  //    smooth-scrolling from the top would look odd.
  if (to.hash) {
    const isFirstLoad = from === START_LOCATION
    return {
      el: to.hash,
      top: getHeaderHeight(),
      behavior: isFirstLoad ? 'auto' : getScrollBehavior(),
    }
  }

  // 3. Anything else (a new page): start at the top.
  return { top: 0 }
}
