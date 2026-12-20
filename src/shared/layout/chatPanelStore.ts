// Pinia store for the chat panel: is it open, and did someone already type a first question?
// The header button, the mobile AskBar, the hero's Ask card and the ChatPanel all use it.
// It lives in shared/ (not features/chat/) because the layout needs it, and shared/ may never
// import from features/. The future chat feature will import it too.

import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useChatPanelStore = defineStore('chatPanel', () => {
  const isChatOpen = ref(false)

  /**
   * A question typed somewhere else (e.g. the hero's Ask card) that the chat should start with.
   * null when the chat was opened without one (header button, AskBar).
   */
  const pendingQuestion = ref<string | null>(null)

  /**
   * Opens the chat. Pass a question to hand it over to the chat; leave it out to just open it.
   * The question is optional so the existing `openChat()` calls keep working unchanged.
   */
  function openChat(question?: string): void {
    const trimmed = question?.trim() ?? ''
    pendingQuestion.value = trimmed === '' ? null : trimmed
    isChatOpen.value = true
  }

  function closeChat(): void {
    isChatOpen.value = false
    // Forget the question, so the next plain openChat() starts empty.
    pendingQuestion.value = null
  }

  return { isChatOpen, pendingQuestion, openChat, closeChat }
})
