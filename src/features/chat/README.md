# chat

The "Ask about Yasmeen" assistant: a side panel on desktop and a bottom sheet on phones, plus the floating AskBar that opens it on mobile.

- **Flow:** `ChatInput` → `store.send()` → `api.ts` `sendChatMessage()` → shared HTTP client (`@/shared/api`) → backend `POST /chat` → the reply is added to `messages`.
- **State** lives in `store.ts` (`useChatStore`): `isChatOpen`, `messages`, `isSending`, `error`, plus `openChat(question?)`, `closeChat()`, `send()`, `retry()`. Components only display it.
- Only the current question is sent: the backend has no conversation memory, and messages are lost on refresh.
- **Edit the copy in `chatContent.ts`.** App.vue places `AskBar` and `ChatPanel` in `AppLayout`'s `#chat` slot. Other features open the chat with `useChatStore().openChat('a question')`, imported from `@/features/chat`.
