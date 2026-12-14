import { afterEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import AppFooter from '../AppFooter.vue'

describe('AppFooter', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('shows the current year, so it never needs a manual update', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2031-03-01'))

    const wrapper = mount(AppFooter)

    expect(wrapper.text()).toContain('© 2031 Myne Official.')
    expect(wrapper.text()).toContain('Vue · Python · FastAPI · OpenAI')
  })
})
