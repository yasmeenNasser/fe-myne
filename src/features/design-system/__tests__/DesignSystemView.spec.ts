import { describe, expect, it, vi } from 'vitest'
import { mount, RouterLinkStub } from '@vue/test-utils'
import { CHAT_CTA_LABEL } from '@/shared/config/site'
import DesignSystemView from '../DesignSystemView.vue'

// Smoke test: the catalog renders every component in both themes without crashing.
describe('DesignSystemView', () => {
  it('renders a dark and a light panel for each section', () => {
    vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener: () => {} }))

    const wrapper = mount(DesignSystemView, { global: { stubs: { RouterLink: RouterLinkStub } } })

    expect(wrapper.findAll('[data-theme="dark"]')).toHaveLength(4)
    expect(wrapper.findAll('[data-theme="light"]')).toHaveLength(4)
    expect(wrapper.text()).toContain(CHAT_CTA_LABEL)

    vi.unstubAllGlobals()
  })
})
