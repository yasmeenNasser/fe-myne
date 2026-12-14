import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { NAV_LINKS } from '@/shared/config/site'
import HomeView from '../HomeView.vue'

describe('HomeView', () => {
  it('has a section for every nav link, so no link points at nothing', () => {
    const wrapper = mount(HomeView)

    for (const link of NAV_LINKS) {
      expect(wrapper.find(link.hash).exists(), `missing section ${link.hash}`).toBe(true)
    }
  })

  it('lays out the sections in mockup order with their labels', () => {
    const wrapper = mount(HomeView)
    const ids = wrapper.findAll('section[id]').map((section) => section.attributes('id'))

    expect(ids).toEqual(['top', 'work', 'experience', 'toolkit', 'contact'])
    expect(wrapper.text()).toContain('01 · Selected work')
    expect(wrapper.text()).toContain('04 · Contact')
  })
})
