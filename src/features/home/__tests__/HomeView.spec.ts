import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
import { createMemoryHistory, createRouter } from 'vue-router'
import { NAV_LINKS } from '@/shared/config/site'
import HomeView from '../HomeView.vue'

// The hero needs Pinia (chat store) and the router (its buttons are RouterLinks),
// so every mount gets both, like in the real app.
function mountHome() {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [{ path: '/', component: HomeView }],
  })
  return mount(HomeView, { global: { plugins: [createPinia(), router] } })
}

describe('HomeView', () => {
  it('has a section for every nav link, so no link points at nothing', () => {
    const wrapper = mountHome()

    for (const link of NAV_LINKS) {
      expect(wrapper.find(link.hash).exists(), `missing section ${link.hash}`).toBe(true)
    }
  })

  it('lays out the sections in mockup order with their labels', () => {
    const wrapper = mountHome()
    const ids = wrapper.findAll('section[id]').map((section) => section.attributes('id'))

    expect(ids).toEqual(['top', 'work', 'experience', 'toolkit', 'contact'])
    expect(wrapper.text()).toContain('01 · Selected work')
    expect(wrapper.text()).toContain('02 · Experience')
    expect(wrapper.text()).toContain('03 · Toolkit')
    expect(wrapper.text()).toContain('04 · Contact')
  })

  it('has exactly one h1, inside the hero', () => {
    const wrapper = mountHome()

    expect(wrapper.findAll('h1')).toHaveLength(1)
    expect(wrapper.find('#top h1').exists()).toBe(true)
  })

  it('shows the stats strip as a list of 4 value/label pairs, outside any nav section', () => {
    const wrapper = mountHome()
    const strip = wrapper.find('dl.stats__list')

    expect(strip.exists()).toBe(true)
    expect(strip.findAll('dt')).toHaveLength(4)
    expect(strip.findAll('dd')).toHaveLength(4)
    expect(strip.text()).toContain('2 companies')
    // Not a nav target: neither the strip nor anything around it gets an id.
    expect(strip.element.closest('[id]')).toBeNull()
    // Only "Gen AI" gets the gradient.
    expect(strip.findAll('.text-aurora').map((value) => value.text())).toEqual(['Gen AI'])
  })

  it('hero buttons point at the work and contact sections', () => {
    const wrapper = mountHome()
    const hrefs = wrapper.findAll('#top a').map((link) => link.attributes('href'))

    expect(hrefs).toEqual(['/#work', '/#contact'])
  })
})
