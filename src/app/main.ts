// App entry point: loads global styles and fonts, then creates and mounts the Vue app.
// index.html loads this file.

// Order matters: fonts and global CSS first, so component styles load after them.
import '@/shared/styles/fonts'
import '@/shared/styles/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
