<!--
  Root component: shows whatever page the router picks for the current URL, inside the app shell
  (header, footer, chat panel). Routes with meta.layout = 'bare' (the dev design-system page)
  render on their own.
-->
<script setup lang="ts">
import { computed } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import { AppLayout } from '@/shared/layout'

const route = useRoute()
const isBare = computed(() => route.meta.layout === 'bare')
</script>

<template>
  <RouterView v-if="isBare" />
  <AppLayout v-else>
    <RouterView />
  </AppLayout>
</template>
