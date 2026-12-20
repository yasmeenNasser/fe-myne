// Pinia store for the chat: is the panel open, the messages, and sending a question.
// Used by the chat components, by App.vue (header button) and by other features through
// '@/features/chat' (e.g. the hero's Ask card calls openChat(question)).

import { defineStore } from 'pinia'
import { ref } from 'vue'
import { ApiError } from '@/shared/api'
import { sendChatMessage } from './api'
import { CHAT_CONTENT } from './chatContent'
import { CHAT_MESSAGE_MAX_LENGTH, type ChatMessage, type ChatRole } from './types'

export const useChatStore = defineStore('chat', () => {
  // ─── Panel ───
  const isChatOpen = ref(false)

  // ─── Conversation ───
  const messages = ref<ChatMessage[]>([])
  /** True while we wait for the backend. Blocks a second send. */
  const isSending = ref(false)
  /** A friendly message to show under the conversation, or null when all is well. */
  const error = ref<string | null>(null)

  // A simple counter is enough for unique ids: messages only live for this page visit.
  let lastId = 0

  function addMessage(role: ChatRole, text: string): void {
    lastId += 1
    messages.value.push({ id: `msg-${lastId}`, role, text, createdAt: new Date() })
  }

  /** Asks the backend about `question` and adds the answer. The question is already on screen. */
  async function requestReply(question: string): Promise<void> {
    isSending.value = true
    error.value = null
    try {
      const reply = await sendChatMessage(question)
      addMessage('assistant', reply)
    } catch (caught) {
      // ApiError messages are written for visitors. Anything else is a bug: show a generic line.
      error.value = caught instanceof ApiError ? caught.message : CHAT_CONTENT.unexpectedError
    } finally {
      isSending.value = false
    }
  }

  /**
   * Sends a question. Ignores empty text and calls made while an answer is still on its way.
   * The question appears right away; the answer (or an error) follows.
   */
  async function send(text: string): Promise<void> {
    const question = text.trim()
    if (question === '' || isSending.value) return

    if (question.length > CHAT_MESSAGE_MAX_LENGTH) {
      error.value = CHAT_CONTENT.tooLongError
      return
    }

    addMessage('user', question)
    await requestReply(question)
  }

  /** After an error: asks the last question again, without adding it a second time. */
  async function retry(): Promise<void> {
    const lastMessage = messages.value[messages.value.length - 1]
    if (isSending.value || lastMessage?.role !== 'user') return
    await requestReply(lastMessage.text)
  }

  /** Opens the panel. Pass a question (e.g. from the hero's Ask card) to send it right away. */
  function openChat(question?: string): void {
    isChatOpen.value = true
    if (question !== undefined) {
      // Not awaited: the panel opens now, the answer arrives whenever it's ready.
      void send(question)
    }
  }

  /** Closes the panel. The conversation stays, so reopening shows it again. */
  function closeChat(): void {
    isChatOpen.value = false
  }

  return { isChatOpen, messages, isSending, error, openChat, closeChat, send, retry }
})
