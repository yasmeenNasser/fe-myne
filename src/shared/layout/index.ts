// Public front door of the app shell. App.vue imports AppLayout; features that need to open
// or close the chat (e.g. a future "Ask Myne AI" button in the contact card) import the store.
export { default as AppLayout } from './AppLayout.vue'
export { useChatPanelStore } from './chatPanelStore'
