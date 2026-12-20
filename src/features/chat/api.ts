// HTTP calls for the chat feature. The store calls these; components never do.
// Goes through the shared HTTP client, which handles the base URL, timeout and errors.

import { ApiError, post } from '@/shared/api'
import { CHAT_CONTENT } from './chatContent'
import type { ChatRequest, ChatResponse } from './types'

/**
 * Sends one question to the backend and returns the AI's answer as plain text.
 * Only the current message is sent: the backend has no conversation memory (yet).
 * Throws ApiError on any failure.
 */
export async function sendChatMessage(message: string): Promise<string> {
  const response = await post<ChatRequest, ChatResponse>('/chat', { message })

  // TypeScript trusts the ChatResponse type, but the network doesn't. Check the one field we
  // use, so a broken backend shows a clear error instead of an empty or "undefined" bubble.
  if (typeof response?.reply !== 'string') {
    throw new ApiError(0, CHAT_CONTENT.invalidReplyError)
  }
  return response.reply
}
