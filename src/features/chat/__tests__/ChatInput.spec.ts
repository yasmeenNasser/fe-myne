// ChatInput keyboard rules: Enter sends, Shift + Enter doesn't, and nothing sends while waiting.
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import ChatInput from '../components/ChatInput.vue'
import { CHAT_MESSAGE_MAX_LENGTH } from '../types'

function mountInput(isSending = false) {
  return mount(ChatInput, { props: { isSending } })
}

describe('ChatInput', () => {
  it('Enter sends the text and clears the box', async () => {
    const wrapper = mountInput()
    const field = wrapper.get('textarea')

    await field.setValue('Where does she work?')
    await field.trigger('keydown', { key: 'Enter' })

    expect(wrapper.emitted('send')).toEqual([['Where does she work?']])
    expect((field.element as HTMLTextAreaElement).value).toBe('')
  })

  it('Shift + Enter does not send (it adds a new line)', async () => {
    const wrapper = mountInput()
    const field = wrapper.get('textarea')

    await field.setValue('Line one')
    await field.trigger('keydown', { key: 'Enter', shiftKey: true })

    expect(wrapper.emitted('send')).toBeUndefined()
  })

  it('does not send empty text or while an answer is on its way', async () => {
    const wrapper = mountInput()
    await wrapper.get('textarea').setValue('   ')
    await wrapper.get('form').trigger('submit')
    expect(wrapper.emitted('send')).toBeUndefined()

    const busy = mountInput(true)
    await busy.get('textarea').setValue('Hello')
    await busy.get('form').trigger('submit')
    expect(busy.emitted('send')).toBeUndefined()
    expect(busy.get('button[type="submit"]').attributes('disabled')).toBeDefined()
  })

  it('is labelled for screen readers and limited to the backend maximum', () => {
    const wrapper = mountInput()
    const field = wrapper.get('textarea')

    expect(wrapper.get(`label[for="${field.attributes('id')}"]`).text()).not.toBe('')
    expect(field.attributes('maxlength')).toBe(String(CHAT_MESSAGE_MAX_LENGTH))
    expect(wrapper.get('button[type="submit"]').attributes('aria-label')).toBe('Send message')
  })
})
