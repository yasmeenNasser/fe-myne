import { describe, it, expect } from 'vitest'

import { mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
import { createMemoryHistory, createRouter } from 'vue-router'
import App from '../App.vue'

// A tiny in-memory router, so the test doesn't depend on real pages.
async function mountAppAt(path: string) {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', component: { render: () => 'Home page' } },
      { path: '/bare', meta: { layout: 'bare' }, component: { render: () => 'Bare page' } },
    ],
  })
  await router.push(path)
  await router.isReady()
  return mount(App, { global: { plugins: [router, createPinia()] }, attachTo: document.body })
}

describe('App', () => {
  it('renders the page inside the app shell', async () => {
    const wrapper = await mountAppAt('/')

    expect(wrapper.find('main#main').text()).toContain('Home page')
    expect(wrapper.find('header').exists()).toBe(true)
    expect(wrapper.find('footer').exists()).toBe(true)
    wrapper.unmount()
  })

  it('skips the shell for routes with meta.layout = "bare"', async () => {
    const wrapper = await mountAppAt('/bare')

    expect(wrapper.text()).toContain('Bare page')
    expect(wrapper.find('header').exists()).toBe(false)
    wrapper.unmount()
  })
})
