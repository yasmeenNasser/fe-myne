# shared/layout/

The app shell: the frame drawn around every normal page. `App.vue` wraps the router's page in `AppLayout`.

| File                 | What it does                                                                                 |
| -------------------- | -------------------------------------------------------------------------------------------- |
| `AppLayout.vue`      | Skip link → `AppHeader` → `<main id="main">` → `AppFooter`, plus `AskBar` and `ChatPanel`.    |
| `AppHeader.vue`      | Sticky header. Desktop: logo, nav, `ThemeToggle`, chat pill. Mobile: logo + ☰.               |
| `MobileMenu.vue`     | The ☰ drop-down: nav links + Dark/Light switch. Display only; the header owns its state.     |
| `ThemeToggle.vue`    | Round moon/sun button (desktop).                                                             |
| `AppFooter.vue`      | Credits + tech stack. Year is computed.                                                      |
| `AskBar.vue`         | Mobile floating bar that opens the chat.                                                     |
| `ChatPanel.vue`      | Desktop right panel / mobile bottom sheet. **Placeholder**: the chat UI is a separate issue. |
| `chatPanelStore.ts`  | Pinia store: `isChatOpen`, `pendingQuestion`, `openChat(question?)`, `closeChat()`.          |

**Breakpoint:** 768px (`MOBILE_BREAKPOINT_PX` in `shared/config/site.ts`). CSS media queries can't read variables, so `@media (width >= 768px)` repeats the number in these files.

**Styles here are unlayered** (no `@layer`), like feature styles, so the header can restyle a `BaseButton` (e.g. the round chat pill) without `!important`.

Open the chat from anywhere (including a feature):

```ts
import { useChatPanelStore } from '@/shared/layout'

const chat = useChatPanelStore()
chat.openChat() // just open it
chat.openChat('Where does she work now?') // open it with a first question
```
