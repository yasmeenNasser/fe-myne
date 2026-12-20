import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { createMemoryHistory, createRouter } from 'vue-router'
import { CHAT_CTA_LABEL, NAV_LINKS } from '@/shared/config/site'
import AppHeader from '../AppHeader.vue'

let wrapper: VueWrapper | undefined

async function mountHeader() {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', component: { render: () => null } },
      { path: '/other', component: { render: () => null } },
    ],
  })
  await router.push('/')
  await router.isReady()
  const pinia = createPinia()
  setActivePinia(pinia)
  // attachTo: focus only works on elements that are in the document.
  wrapper = mount(AppHeader, {
    props: { isChatOpen: false },
    global: { plugins: [router, pinia] },
    attachTo: document.body,
  })
  return { header: wrapper, router }
}

function menuButton(header: VueWrapper) {
  return header.get('button[aria-controls="mobile-menu"]')
}

describe('AppHeader', () => {
  beforeEach(() => {
    document.body.innerHTML = ''
  })

  afterEach(() => {
    wrapper?.unmount()
  })

  it('shows every nav link and the chat button with the shared label', async () => {
    const { header } = await mountHeader()
    const desktopNav = header.get('.app-header__nav')

    expect(desktopNav.findAll('a').map((link) => link.text())).toEqual(
      NAV_LINKS.map((link) => link.label),
    )
    expect(header.get('.app-header__chat').text()).toBe(CHAT_CTA_LABEL)
  })

  it('opens and closes the mobile menu, with aria-expanded and focus handling', async () => {
    const { header } = await mountHeader()
    const button = menuButton(header)
    ;(button.element as HTMLElement).focus()

    await button.trigger('click')
    await flushPromises()

    expect(button.attributes('aria-expanded')).toBe('true')
    expect(header.get('#mobile-menu').isVisible()).toBe(true)
    expect(document.activeElement?.textContent?.trim()).toBe(NAV_LINKS[0]?.label)
    expect(document.body.style.overflow).toBe('hidden')

    await button.trigger('click')
    await flushPromises()

    expect(button.attributes('aria-expanded')).toBe('false')
    expect(document.activeElement).toBe(button.element)
    expect(document.body.style.overflow).toBe('')
  })

  it('closes the menu on Escape and returns focus to ☰ even if the click never focused it', async () => {
    const { header } = await mountHeader()
    // Like Safari: clicking a button does NOT focus it, so focus is still on <body>.
    await menuButton(header).trigger('click')
    await flushPromises()

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await flushPromises()

    expect(menuButton(header).attributes('aria-expanded')).toBe('false')
    expect(document.activeElement).toBe(menuButton(header).element)
  })

  it('closes the menu when a link is clicked or the route changes', async () => {
    const { header, router } = await mountHeader()
    await menuButton(header).trigger('click')
    await header.get('#mobile-menu a').trigger('click')
    await flushPromises()
    expect(menuButton(header).attributes('aria-expanded')).toBe('false')

    await menuButton(header).trigger('click')
    await router.push('/other')
    await flushPromises()
    expect(menuButton(header).attributes('aria-expanded')).toBe('false')
  })

  it('asks to open the chat, and hides its chat button while the chat is open', async () => {
    const { header } = await mountHeader()

    await header.get('.app-header__chat').trigger('click')
    expect(header.emitted('openChat')).toHaveLength(1)

    // App.vue opens the chat and passes the new state back down.
    await header.setProps({ isChatOpen: true })
    expect(header.get('.app-header__chat').isVisible()).toBe(false)
  })

  it('theme toggle label says what a click will do', async () => {
    const { header } = await mountHeader()
    const toggle = header.get('.theme-toggle')
    const before = toggle.attributes('aria-label')

    await toggle.trigger('click')

    expect([before, toggle.attributes('aria-label')].sort()).toEqual([
      'Switch to dark theme',
      'Switch to light theme',
    ])
  })
})
