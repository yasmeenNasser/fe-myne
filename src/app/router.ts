// App routes: maps each URL to the page (feature view) that renders it.

import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = []

// Dev-only: the design-system catalog (all tokens and base components, both themes).
// import.meta.env.DEV is false in production builds, so Vite removes this whole block
// and the page never ships to real users.
if (import.meta.env.DEV) {
  routes.push({
    path: '/design-system',
    name: 'design-system',
    // Lazy-loaded: this page's code is only downloaded when you visit the URL.
    component: () => import('@/features/design-system').then((module) => module.DesignSystemView),
  })
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
