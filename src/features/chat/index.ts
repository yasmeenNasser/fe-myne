// Public front door of the chat feature: the only things other code may import.
// App.vue places AskBar and ChatPanel in the app shell; other features open the chat with
// useChatStore().openChat(question?).
export { default as AskBar } from './components/AskBar.vue'
export { default as ChatPanel } from './components/ChatPanel.vue'
export { useChatStore } from './store'
