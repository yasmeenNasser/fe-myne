import { afterEach, describe, expect, it } from 'vitest'
import { defineComponent, h, ref } from 'vue'
import { flushPromises, mount } from '@vue/test-utils'
import { useFocusTrap } from '../useFocusTrap'
import { useScrollLock } from '../useScrollLock'

function pressTab(shiftKey = false) {
  const event = new KeyboardEvent('keydown', { key: 'Tab', shiftKey, cancelable: true })
  document.dispatchEvent(event)
  return event
}

describe('useFocusTrap', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('wraps Tab inside the container and restores focus on close', async () => {
    const isOpen = ref(false)
    const opener = document.createElement('button')
    document.body.append(opener)
    opener.focus()

    mount(
      defineComponent({
        setup() {
          const container = ref<HTMLElement | null>(null)
          useFocusTrap(container, isOpen)
          return () =>
            h('div', { ref: container }, [
              h('button', { id: 'first' }),
              h('button', { id: 'last' }),
            ])
        },
      }),
      { attachTo: document.body },
    )

    isOpen.value = true
    await flushPromises()
    expect(document.activeElement?.id).toBe('first')

    // Shift+Tab on the first element wraps to the last one.
    expect(pressTab(true).defaultPrevented).toBe(true)
    expect(document.activeElement?.id).toBe('last')

    // Tab on the last element wraps back to the first.
    expect(pressTab().defaultPrevented).toBe(true)
    expect(document.activeElement?.id).toBe('first')

    isOpen.value = false
    await flushPromises()
    expect(document.activeElement).toBe(opener)
  })
})

describe('useScrollLock', () => {
  it('keeps the page locked until every lock is released', async () => {
    const menuOpen = ref(false)
    const chatOpen = ref(false)
    mount(
      defineComponent({
        setup() {
          useScrollLock(menuOpen)
          useScrollLock(chatOpen)
          return () => h('div')
        },
      }),
    )

    menuOpen.value = true
    chatOpen.value = true
    await flushPromises()
    expect(document.body.style.overflow).toBe('hidden')

    menuOpen.value = false
    await flushPromises()
    expect(document.body.style.overflow).toBe('hidden')

    chatOpen.value = false
    await flushPromises()
    expect(document.body.style.overflow).toBe('')
  })
})
