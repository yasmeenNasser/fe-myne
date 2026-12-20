// The chat UI working together: store, mobile AskBar and ChatPanel (messages, input, errors).
// The backend call is replaced with a fake (vi.mock), so no test talks to a real server.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { ApiError } from '@/shared/api'
import { CHAT_EXAMPLE_QUESTION } from '@/shared/config/site'
import { sendChatMessage } from '../api'
import { CHAT_CONTENT } from '../chatContent'
import AskBar from '../components/AskBar.vue'
import ChatPanel from '../components/ChatPanel.vue'
import { useChatStore } from '../store'

vi.mock('../api', () => ({ sendChatMessage: vi.fn<(message: string) => Promise<string>>() }))
const fakeSend = vi.mocked(sendChatMessage)

let wrappers: VueWrapper[] = []

function mountShell() {
  const pinia = createPinia()
  setActivePinia(pinia)
  const global = { plugins: [pinia], stubs: { transition: false } }
  const askBar = mount(AskBar, { global, attachTo: document.body })
  const panel = mount(ChatPanel, { global, attachTo: document.body })
  wrappers = [askBar, panel]
  return { askBar, panel, chat: useChatStore() }
}

describe('chat shell', () => {
  beforeEach(() => {
    document.body.innerHTML = ''
    fakeSend.mockReset()
  })

  afterEach(() => {
    wrappers.forEach((wrapper) => wrapper.unmount())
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

  it('shows the empty state with example questions; clicking one sends it', async () => {
    fakeSend.mockResolvedValue('She works at Experian.')
    const { panel, chat } = mountShell()
    chat.openChat()
    await flushPromises()

    const examples = panel.findAll('.chat-empty__example')
    expect(examples.length).toBe(CHAT_CONTENT.exampleQuestions.length)

    await examples[0]!.trigger('click')
    await flushPromises()

    expect(fakeSend).toHaveBeenCalledWith(CHAT_CONTENT.exampleQuestions[0])
    expect(panel.find('.chat-empty').exists()).toBe(false)
    expect(panel.get('[aria-live="polite"]').text()).toContain('She works at Experian.')
  })

  it('openChat(question) opens the panel and sends the question (hero card handoff)', async () => {
    fakeSend.mockResolvedValue('Yes, with Azure AI Search.')
    const { panel, chat } = mountShell()

    chat.openChat('  Does she know RAG?  ')
    await flushPromises()

    expect(chat.isChatOpen).toBe(true)
    expect(fakeSend).toHaveBeenCalledWith('Does she know RAG?')
    const log = panel.get('[role="log"]')
    expect(log.text()).toContain('Does she know RAG?')
    expect(log.text()).toContain('Yes, with Azure AI Search.')
  })

  it('shows "Thinking…" while waiting, then the error with a working "Try again"', async () => {
    // A promise we resolve by hand, so the test can look at the "waiting" moment.
    let rejectFirst: (error: Error) => void = () => {}
    fakeSend.mockImplementationOnce(() => new Promise((_resolve, reject) => (rejectFirst = reject)))
    const { panel, chat } = mountShell()

    chat.openChat('Where does she work now?')
    await flushPromises()
    expect(panel.get('[role="status"]').text()).toContain(CHAT_CONTENT.thinking)
    expect(panel.get('button[type="submit"]').attributes('disabled')).toBeDefined()

    rejectFirst(new ApiError(503, 'The server is having trouble right now.'))
    await flushPromises()
    expect(panel.find('[role="status"]').exists()).toBe(false)
    expect(panel.get('[role="alert"]').text()).toContain('The server is having trouble right now.')

    fakeSend.mockResolvedValueOnce('At Experian.')
    await panel.get('[role="alert"] button').trigger('click')
    await flushPromises()

    expect(panel.find('[role="alert"]').exists()).toBe(false)
    expect(panel.findAll('.chat-bubble--user')).toHaveLength(1) // the question isn't duplicated
    expect(panel.get('.chat-bubble--assistant').text()).toContain('At Experian.')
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
