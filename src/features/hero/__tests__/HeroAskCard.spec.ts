// The hero's Ask card: chips swap the sample Q&A, and sending hands the question to the chat store.
import { beforeEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { useChatPanelStore } from '@/shared/layout'
import HeroAskCard from '../components/HeroAskCard.vue'
import { HERO_CONTENT } from '../heroContent'

const { samples } = HERO_CONTENT.askCard

function mountCard() {
  const pinia = createPinia()
  setActivePinia(pinia)
  const wrapper = mount(HeroAskCard, { global: { plugins: [pinia] } })
  return { wrapper, chat: useChatPanelStore() }
}

describe('HeroAskCard', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('starts on the first sample, with only the first chip pressed', () => {
    const { wrapper } = mountCard()
    const chips = wrapper.findAll('.ask-card__chips button')

    expect(wrapper.get('[aria-live="polite"]').text()).toContain(samples[0]!.answer)
    expect(chips.map((chip) => chip.attributes('aria-pressed'))).toEqual([
      'true',
      'false',
      'false',
      'false',
    ])
  })

  it('swaps the question and answer when a chip is clicked', async () => {
    const { wrapper } = mountCard()
    const chips = wrapper.findAll('.ask-card__chips button')

    await chips[2]!.trigger('click')

    const conversation = wrapper.get('[aria-live="polite"]')
    expect(conversation.text()).toContain(samples[2]!.question)
    expect(conversation.text()).toContain(samples[2]!.answer)
    expect(chips[2]!.attributes('aria-pressed')).toBe('true')
    expect(chips[0]!.attributes('aria-pressed')).toBe('false')
  })

  it('does nothing when the input is empty or only spaces', async () => {
    const { wrapper, chat } = mountCard()

    await wrapper.get('input').setValue('   ')
    await wrapper.get('form').trigger('submit')

    expect(chat.isChatOpen).toBe(false)
  })

  it('opens the chat with the typed question and clears the input', async () => {
    const { wrapper, chat } = mountCard()
    const input = wrapper.get('input')

    await input.setValue('  Does she know RAG?  ')
    await wrapper.get('form').trigger('submit')

    expect(chat.isChatOpen).toBe(true)
    expect(chat.pendingQuestion).toBe('Does she know RAG?')
    expect((input.element as HTMLInputElement).value).toBe('')
  })

  it('labels the input and the send button for screen readers', () => {
    const { wrapper } = mountCard()

    expect(wrapper.get('label[for="ask-card-input"]').text()).toBe('Ask a question')
    expect(wrapper.get('button[type="submit"]').attributes('aria-label')).toBe('Send question')
  })
})
