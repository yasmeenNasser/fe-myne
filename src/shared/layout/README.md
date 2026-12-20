# shared/layout/

The app shell: the frame drawn around every normal page. `App.vue` wraps the router's page in `AppLayout`.

| File                 | What it does                                                                                 |
| -------------------- | -------------------------------------------------------------------------------------------- |
| `AppLayout.vue`      | Skip link → `AppHeader` → `<main id="main">` → `AppFooter`, then the `#chat` slot.           |
| `AppHeader.vue`      | Sticky header. Desktop: logo, nav, `ThemeToggle`, chat pill. Mobile: logo + ☰.               |
| `MobileMenu.vue`     | The ☰ drop-down: nav links + Dark/Light switch. Display only; the header owns its state.     |
| `ThemeToggle.vue`    | Round moon/sun button (desktop).                                                             |
| `AppFooter.vue`      | Credits + tech stack. Year is computed.                                                      |

**Breakpoint:** 768px (`MOBILE_BREAKPOINT_PX` in `shared/config/site.ts`). CSS media queries can't read variables, so `@media (width >= 768px)` repeats the number in these files.

**Styles here are unlayered** (no `@layer`), like feature styles, so the header can restyle a `BaseButton` (e.g. the round chat pill) without `!important`.

**The chat is not in here.** It lives in `features/chat/`, and `shared/` never imports from `features/`. So the shell only offers a way in:

- `AppLayout` has an `isChatOpen` prop, an `openChat` event (the header's "Ask Myne AI" pill) and a `#chat` slot.
- `App.vue` connects them to the chat feature:

```vue
<AppLayout :is-chat-open="chat.isChatOpen" @open-chat="chat.openChat()">
  <RouterView />
  <template #chat>
    <AskBar />
    <ChatPanel />
  </template>
</AppLayout>
```

To open the chat from a feature, use `useChatStore().openChat(question?)` from `@/features/chat`.
