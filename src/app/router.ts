// App routes: maps each URL to the page (feature view) that renders it.

import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import { HomeView } from '@/features/home'
import { scrollBehavior } from './scrollBehavior'

// Extra info a route can carry. TypeScript "declaration merging" adds our field to the
// router's own RouteMeta type, so `route.meta.layout` is typed everywhere.
declare module 'vue-router' {
  interface RouteMeta {
    /** 'bare' = render the page without the app shell (no header, footer or chat). */
    layout?: 'bare'
  }
}

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    // Not lazy-loaded on purpose: a shared /#experience link needs the sections on screen
    // straight away, so the router can scroll to them.
    component: HomeView,
  },
]

// Dev-only: the design-system catalog (all tokens and base components, both themes).
// import.meta.env.DEV is false in production builds, so Vite removes this whole block
// and the page never ships to real users.
if (import.meta.env.DEV) {
  routes.push({
    path: '/design-system',
    name: 'design-system',
    meta: { layout: 'bare' },
    // Lazy-loaded: this page's code is only downloaded when you visit the URL.
    component: () => import('@/features/design-system').then((module) => module.DesignSystemView),
  })
}

// Catch-all: must stay LAST. Any URL not matched above shows the friendly 404 page.
routes.push({
  path: '/:pathMatch(.*)*',
  name: 'not-found',
  component: () => import('@/features/not-found').then((module) => module.NotFoundView),
})

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior,
})

export default router
