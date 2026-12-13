import { describe, it, expect } from 'vitest'

import { mount } from '@vue/test-utils'
import { createMemoryHistory, createRouter } from 'vue-router'
import App from '../App.vue'

describe('App', () => {
  it('renders the page for the current route', async () => {
    // A tiny in-memory router, so the test doesn't depend on real pages.
    const router = createRouter({
      history: createMemoryHistory(),
      routes: [{ path: '/', component: { render: () => 'Home page' } }],
    })
    await router.push('/')
    await router.isReady()

    const wrapper = mount(App, { global: { plugins: [router] } })

    expect(wrapper.text()).toContain('Home page')
  })
})
