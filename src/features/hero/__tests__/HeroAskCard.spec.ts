// The hero's Ask card: chips swap the sample Q&A, and sending hands the question to the chat store.
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { useChatStore } from '@/features/chat'
import HeroAskCard from '../components/HeroAskCard.vue'
import { HERO_CONTENT } from '../heroContent'

const { samples } = HERO_CONTENT.askCard

function mountCard() {
  const pinia = createPinia()
  setActivePinia(pinia)
  const wrapper = mount(HeroAskCard, { global: { plugins: [pinia] } })
  const chat = useChatStore()
  // Replace openChat with a spy: we only check the card hands the question over. Sending it
  // (and calling the backend) is the chat feature's job, tested there.
  const openChat = vi.spyOn(chat, 'openChat').mockImplementation(() => {})
  return { wrapper, openChat }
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
    const { wrapper, openChat } = mountCard()

    await wrapper.get('input').setValue('   ')
    await wrapper.get('form').trigger('submit')

    expect(openChat).not.toHaveBeenCalled()
  })

  it('opens the chat with the typed question and clears the input', async () => {
    const { wrapper, openChat } = mountCard()
    const input = wrapper.get('input')

    await input.setValue('  Does she know RAG?  ')
    await wrapper.get('form').trigger('submit')

    expect(openChat).toHaveBeenCalledWith('Does she know RAG?')
    expect((input.element as HTMLInputElement).value).toBe('')
  })

  it('labels the input and the send button for screen readers', () => {
    const { wrapper } = mountCard()

    expect(wrapper.get('label[for="ask-card-input"]').text()).toBe('Ask a question')
    expect(wrapper.get('button[type="submit"]').attributes('aria-label')).toBe('Send question')
  })
})
