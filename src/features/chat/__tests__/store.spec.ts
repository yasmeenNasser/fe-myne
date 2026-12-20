// The chat store's rules: trim, ignore empty, one question at a time, keep the question on error.
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { ApiError } from '@/shared/api'
import { sendChatMessage } from '../api'
import { CHAT_CONTENT } from '../chatContent'
import { useChatStore } from '../store'
import { CHAT_MESSAGE_MAX_LENGTH } from '../types'

vi.mock('../api', () => ({ sendChatMessage: vi.fn<(message: string) => Promise<string>>() }))
const fakeSend = vi.mocked(sendChatMessage)

describe('chat store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    fakeSend.mockReset()
  })

  it('opens and closes, and keeps the conversation when closed', async () => {
    fakeSend.mockResolvedValue('Hello!')
    const chat = useChatStore()

    chat.openChat()
    expect(chat.isChatOpen).toBe(true)
    expect(fakeSend).not.toHaveBeenCalled() // no question, nothing sent

    await chat.send('Hi')
    chat.closeChat()
    expect(chat.isChatOpen).toBe(false)
    expect(chat.messages).toHaveLength(2)
  })

  it('sends the trimmed text, then adds the user message and the reply in order', async () => {
    fakeSend.mockResolvedValue('At Experian.')
    const chat = useChatStore()

    const sending = chat.send('  Where does she work?  ')
    // The question shows up right away, before the answer arrives.
    expect(chat.messages.map((m) => m.text)).toEqual(['Where does she work?'])
    expect(chat.isSending).toBe(true)

    await sending
    expect(fakeSend).toHaveBeenCalledWith('Where does she work?')
    expect(chat.messages.map((m) => m.role)).toEqual(['user', 'assistant'])
    expect(chat.messages[1]!.text).toBe('At Experian.')
    expect(chat.isSending).toBe(false)
    expect(chat.messages[0]!.id).not.toBe(chat.messages[1]!.id)
  })

  it('ignores empty text and a second send while waiting', async () => {
    fakeSend.mockResolvedValue('ok')
    const chat = useChatStore()

    await chat.send('   ')
    expect(fakeSend).not.toHaveBeenCalled()

    const first = chat.send('First')
    await chat.send('Second') // blocked: still waiting for "First"
    await first

    expect(fakeSend).toHaveBeenCalledTimes(1)
    expect(chat.messages.map((m) => m.text)).toEqual(['First', 'ok'])
  })

  it('refuses text over the limit without calling the backend', async () => {
    const chat = useChatStore()

    await chat.send('a'.repeat(CHAT_MESSAGE_MAX_LENGTH + 1))

    expect(fakeSend).not.toHaveBeenCalled()
    expect(chat.error).toBe(CHAT_CONTENT.tooLongError)
  })

  it('on error keeps the question, shows a friendly message, and retry() asks again once', async () => {
    fakeSend.mockRejectedValueOnce(new ApiError(0, 'Couldn’t reach the server.'))
    const chat = useChatStore()

    await chat.send('Side projects?')
    expect(chat.messages.map((m) => m.text)).toEqual(['Side projects?'])
    expect(chat.error).toBe('Couldn’t reach the server.')

    fakeSend.mockResolvedValueOnce('Musicly.')
    await chat.retry()

    expect(chat.error).toBeNull()
    expect(chat.messages.map((m) => m.text)).toEqual(['Side projects?', 'Musicly.'])
  })

  it('shows a generic message for unexpected (non-API) errors', async () => {
    fakeSend.mockRejectedValueOnce(new TypeError('x is undefined'))
    const chat = useChatStore()

    await chat.send('Hi')

    expect(chat.error).toBe(CHAT_CONTENT.unexpectedError)
  })
})
