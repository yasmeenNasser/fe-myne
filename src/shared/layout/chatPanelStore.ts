// Pinia store for ONE thing: is the chat panel open? The header button, the mobile AskBar and
// the ChatPanel all read it. It lives in shared/ (not features/chat/) because the layout needs
// it, and shared/ may never import from features/. The future chat feature will import it too.

import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useChatPanelStore = defineStore('chatPanel', () => {
  const isChatOpen = ref(false)

  function openChat(): void {
    isChatOpen.value = true
  }

  function closeChat(): void {
    isChatOpen.value = false
  }

  return { isChatOpen, openChat, closeChat }
})
