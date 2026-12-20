// The chat "space": the store, the mobile AskBar and the placeholder ChatPanel working together.
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { CHAT_EXAMPLE_QUESTION } from '@/shared/config/site'
import AskBar from '../AskBar.vue'
import ChatPanel from '../ChatPanel.vue'
import { useChatPanelStore } from '../chatPanelStore'

let wrappers: VueWrapper[] = []

function mountShell() {
  const pinia = createPinia()
  setActivePinia(pinia)
  const global = { plugins: [pinia], stubs: { transition: false } }
  const askBar = mount(AskBar, { global, attachTo: document.body })
  const panel = mount(ChatPanel, { global, attachTo: document.body })
  wrappers = [askBar, panel]
  return { askBar, panel, chat: useChatPanelStore() }
}

describe('chat shell', () => {
  beforeEach(() => {
    document.body.innerHTML = ''
  })

  afterEach(() => {
    wrappers.forEach((wrapper) => wrapper.unmount())
  })

  it('store opens and closes', () => {
    setActivePinia(createPinia())
    const chat = useChatPanelStore()

    chat.openChat()
    expect(chat.isChatOpen).toBe(true)
    chat.closeChat()
    expect(chat.isChatOpen).toBe(false)
  })

  it('openChat(question) keeps the question until the chat closes; plain openChat() has none', async () => {
    const { panel, chat } = mountShell()

    chat.openChat('  Where does she work now?  ')
    await flushPromises()
    expect(chat.pendingQuestion).toBe('Where does she work now?')
    expect(panel.text()).toContain('You asked: “Where does she work now?”')

    chat.closeChat()
    expect(chat.pendingQuestion).toBeNull()

    chat.openChat()
    expect(chat.pendingQuestion).toBeNull()
  })

  it('AskBar shows the example question and opens the panel, then hides', async () => {
    const { askBar, panel } = mountShell()
    expect(askBar.text()).toContain(`“${CHAT_EXAMPLE_QUESTION}”`)
    expect(panel.find('[role="dialog"]').exists()).toBe(false)

    await askBar.get('button').trigger('click')
    await flushPromises()

    expect(panel.find('[role="dialog"]').exists()).toBe(true)
    expect(askBar.get('button').isVisible()).toBe(false)
  })

  it('moves focus to the close button, closes with it and returns focus', async () => {
    const { askBar, panel, chat } = mountShell()
    const opener = askBar.get('button').element as HTMLElement
    opener.focus()

    await askBar.get('button').trigger('click')
    await flushPromises()
    const closeButton = panel.get('.chat-panel__close')
    expect(document.activeElement).toBe(closeButton.element)

    await closeButton.trigger('click')
    await flushPromises()

    expect(chat.isChatOpen).toBe(false)
    expect(document.activeElement).toBe(opener)
  })

  it('closes on Escape and when the dimmed page is clicked', async () => {
    const { panel, chat } = mountShell()

    chat.openChat()
    await flushPromises()
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    expect(chat.isChatOpen).toBe(false)

    chat.openChat()
    await flushPromises()
    await panel.get('.chat-scrim').trigger('click')
    expect(chat.isChatOpen).toBe(false)
  })
})
