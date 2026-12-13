import { describe, expect, it } from 'vitest'
import { mount, RouterLinkStub } from '@vue/test-utils'
import BaseButton from '../BaseButton.vue'

// RouterLinkStub stands in for the real RouterLink, so we don't need a router in unit tests.
const global = { stubs: { RouterLink: RouterLinkStub } }

describe('BaseButton', () => {
  it('renders a primary <button type="button"> by default', () => {
    const wrapper = mount(BaseButton, { slots: { default: 'See my work' }, global })

    expect(wrapper.element.tagName).toBe('BUTTON')
    expect(wrapper.attributes('type')).toBe('button')
    expect(wrapper.classes()).toContain('base-button--primary')
    expect(wrapper.text()).toBe('See my work')
  })

  it('applies the variant class', () => {
    const wrapper = mount(BaseButton, { props: { variant: 'ai' }, global })

    expect(wrapper.classes()).toContain('base-button--ai')
  })

  it('renders an <a> when given href', () => {
    const wrapper = mount(BaseButton, { props: { href: 'mailto:hi@example.com' }, global })

    expect(wrapper.element.tagName).toBe('A')
    expect(wrapper.attributes('href')).toBe('mailto:hi@example.com')
    expect(wrapper.attributes('type')).toBeUndefined()
  })

  it('renders a RouterLink when given to', () => {
    const wrapper = mount(BaseButton, { props: { to: '/work' }, global })

    expect(wrapper.findComponent(RouterLinkStub).props('to')).toBe('/work')
  })

  it('is disabled, busy and shows a spinner while loading', () => {
    const wrapper = mount(BaseButton, { props: { loading: true }, global })

    expect(wrapper.attributes('disabled')).toBeDefined()
    expect(wrapper.attributes('aria-busy')).toBe('true')
    expect(wrapper.find('.base-button__spinner').exists()).toBe(true)
  })

  it('a disabled link becomes a disabled button so it cannot be followed', () => {
    const wrapper = mount(BaseButton, { props: { href: '/x', disabled: true }, global })

    expect(wrapper.element.tagName).toBe('BUTTON')
    expect(wrapper.attributes('disabled')).toBeDefined()
  })

  it('does not emit clicks when disabled', async () => {
    const wrapper = mount(BaseButton, { props: { disabled: true }, global })

    await wrapper.trigger('click')

    expect(wrapper.emitted('click')).toBeUndefined()
  })
})
