# hero

The top of the home page (`#top`): status pill, the page's only `<h1>`, intro text, two scroll buttons, and on desktop the "Ask about Yasmeen" preview card.

- **Edit the copy in `heroContent.ts`.** The components only display it.
- Chips in the card swap the sample Q&A. Sending a question calls `openChat(question)` from the shared chat store (`@/shared/layout`), so the chat panel opens with it. No API calls happen here.
- On phones the card is hidden (as in the mobile mockup): the floating AskBar opens the chat there.

`HomeView` (features/home) renders it via `import { HeroSection } from '@/features/hero'`.
