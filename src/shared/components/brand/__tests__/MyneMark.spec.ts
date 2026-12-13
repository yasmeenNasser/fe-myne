import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import MyneMark from '../MyneMark.vue'
import MyneLogo from '../MyneLogo.vue'

describe('MyneMark', () => {
  it('is an image named "myne" for screen readers by default', () => {
    const wrapper = mount(MyneMark)

    expect(wrapper.attributes('role')).toBe('img')
    expect(wrapper.attributes('aria-label')).toBe('myne')
    expect(wrapper.attributes('aria-hidden')).toBeUndefined()
  })

  it('is hidden from screen readers when the label is empty', () => {
    const wrapper = mount(MyneMark, { props: { label: '' } })

    expect(wrapper.attributes('aria-hidden')).toBe('true')
    expect(wrapper.attributes('role')).toBeUndefined()
    expect(wrapper.attributes('aria-label')).toBeUndefined()
  })

  it.each([
    { size: 48, stroke: '4.2', radius: '3.2' },
    { size: 32, stroke: '4.2', radius: '3.2' },
    { size: 24, stroke: '5', radius: '3.8' },
    { size: 16, stroke: '5.5', radius: '4' },
    { size: 12, stroke: '7', radius: '5' },
  ])('at $size px uses stroke $stroke and dot radius $radius', ({ size, stroke, radius }) => {
    const wrapper = mount(MyneMark, { props: { size } })

    expect(wrapper.attributes('width')).toBe(String(size))
    expect(wrapper.find('path').attributes('stroke-width')).toBe(stroke)
    expect(wrapper.find('circle').attributes('r')).toBe(radius)
  })

  it('adds the thinking class only while thinking', async () => {
    const wrapper = mount(MyneMark)
    expect(wrapper.classes()).not.toContain('myne-mark--thinking')

    await wrapper.setProps({ thinking: true })
    expect(wrapper.classes()).toContain('myne-mark--thinking')
  })
})

describe('MyneLogo', () => {
  it('shows the word "myne." and hides the mark from screen readers', () => {
    const wrapper = mount(MyneLogo)

    expect(wrapper.text()).toBe('myne.')
    expect(wrapper.find('svg').attributes('aria-hidden')).toBe('true')
  })
})
