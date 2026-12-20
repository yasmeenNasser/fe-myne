<!--
  Root component: shows whatever page the router picks for the current URL, inside the app shell
  (header, footer, chat panel). Routes with meta.layout = 'bare' (the dev design-system page)
  render on their own.
  It also connects the shell to the chat feature: shared/layout can't import features/, but
  app/ can, so the wiring happens here.
-->
<script setup lang="ts">
import { computed } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import { AskBar, ChatPanel, useChatStore } from '@/features/chat'
import { AppLayout } from '@/shared/layout'

const route = useRoute()
const isBare = computed(() => route.meta.layout === 'bare')
const chat = useChatStore()
</script>

<template>
  <RouterView v-if="isBare" />
  <AppLayout v-else :is-chat-open="chat.isChatOpen" @open-chat="chat.openChat()">
    <RouterView />

    <template #chat>
      <AskBar />
      <ChatPanel />
    </template>
  </AppLayout>
</template>
