import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import ToolkitSection from '../ToolkitSection.vue'

describe('ToolkitSection', () => {
  it('is the #toolkit nav target with its eyebrow and heading', () => {
    const wrapper = mount(ToolkitSection)

    expect(wrapper.find('section#toolkit').exists()).toBe(true)
    expect(wrapper.text()).toContain('03 · Toolkit')
    expect(wrapper.find('h2').text()).toBe('What I work with')
  })

  it('shows the four skill groups in order, each skill as a tool chip', () => {
    const wrapper = mount(ToolkitSection)
    const titles = wrapper.findAll('.skill-group__title').map((title) => title.text())

    expect(titles).toEqual([
      'Frontend',
      'Design & media',
      'Backend & shipping',
      'Now learning — Gen AI',
    ])
    expect(wrapper.findAll('.skill-group')[0]?.findAll('.base-chip--tool')).toHaveLength(9)
  })

  it('styles only the "Now learning" card as learning', () => {
    const wrapper = mount(ToolkitSection)
    const learning = wrapper.findAll('.skill-group.is-learning')

    expect(learning).toHaveLength(1)
    expect(learning[0]?.text()).toContain('Azure AI Search')
  })

  // The CSS reset only removes bullets/numbers from lists marked role="list" (see reset.css).
  // Without it the browser draws "1." / "•" next to every entry, which the design doesn't have.
  it('marks every list role="list" so the reset hides the browser bullets and numbers', () => {
    const wrapper = mount(ToolkitSection)
    const lists = wrapper.findAll('ul, ol')

    expect(lists.length).toBeGreaterThan(0)
    for (const list of lists) {
      expect(list.attributes('role')).toBe('list')
    }
  })
})
