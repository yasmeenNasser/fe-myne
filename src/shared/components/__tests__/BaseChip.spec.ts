import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import BaseChip from '../BaseChip.vue'
import BaseSectionLabel from '../BaseSectionLabel.vue'

describe('BaseChip', () => {
  it('a suggestion chip is a button that reports its pressed state', () => {
    const wrapper = mount(BaseChip, { props: { selected: true }, slots: { default: 'Skills?' } })

    expect(wrapper.element.tagName).toBe('BUTTON')
    expect(wrapper.attributes('aria-pressed')).toBe('true')
  })

  it('a tool chip is static text, not a button', () => {
    const wrapper = mount(BaseChip, { props: { variant: 'tool' }, slots: { default: 'Figma' } })

    expect(wrapper.element.tagName).toBe('SPAN')
    expect(wrapper.attributes('aria-pressed')).toBeUndefined()
  })
})

describe('BaseSectionLabel', () => {
  it('shows the index and label and hides the decoration from screen readers', () => {
    const wrapper = mount(BaseSectionLabel, { props: { index: '01', label: 'Selected work' } })

    expect(wrapper.text()).toContain('01')
    expect(wrapper.text()).toContain('Selected work')
    expect(wrapper.find('.base-section-label__line').attributes('aria-hidden')).toBe('true')
    expect(wrapper.find('.base-section-label__circle').attributes('aria-hidden')).toBe('true')
  })
})
