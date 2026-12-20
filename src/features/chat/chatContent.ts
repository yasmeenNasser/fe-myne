// All the words in the chat panel. Edit copy here; the components only display it.

import { CHAT_EXAMPLE_QUESTION } from '@/shared/config/site'
import { CHAT_MESSAGE_MAX_LENGTH } from './types'

export const CHAT_CONTENT = {
  emptyTitle: 'Hi! I’m Myne, Yasmeen’s assistant.',
  emptyText: 'Ask me about her work, skills or projects. Try one of these:',
  /** Shown as buttons in the empty state. Keep it to 2–3 so they fit on a phone. */
  exampleQuestions: [
    CHAT_EXAMPLE_QUESTION,
    'Which tools does she use?',
    'What is she learning now?',
  ],
  /** Screen-reader-only name of the message list. */
  conversationLabel: 'Conversation',
  /** Screen-reader-only words read before each bubble, since the left/right position isn't heard. */
  userPrefix: 'You:',
  assistantPrefix: 'Myne:',
  thinking: 'Thinking…',
  retryLabel: 'Try again',
  inputLabel: 'Your question',
  inputPlaceholder: 'Ask anything about Yasmeen…',
  inputHint: 'Enter to send, Shift + Enter for a new line',
  sendLabel: 'Send message',
  /** Used when the error isn't an ApiError (a bug in our own code), so we never show raw details. */
  unexpectedError: 'Something went wrong. Please try again.',
  tooLongError: `That question is too long. Please keep it under ${CHAT_MESSAGE_MAX_LENGTH} characters.`,
  invalidReplyError: 'The assistant sent an answer the app couldn’t read. Please try again.',
} as const
