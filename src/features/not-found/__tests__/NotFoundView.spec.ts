import { describe, expect, it } from 'vitest'
import { mount, RouterLinkStub } from '@vue/test-utils'
import NotFoundView from '../NotFoundView.vue'

describe('NotFoundView', () => {
  it('offers a way back home', () => {
    const wrapper = mount(NotFoundView, { global: { stubs: { RouterLink: RouterLinkStub } } })
    const link = wrapper.findComponent(RouterLinkStub)

    expect(link.text()).toBe('Back home')
    expect(link.props('to')).toEqual({ path: '/', hash: '#top' })
  })
})
