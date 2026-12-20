// Types for the chat feature. ChatRequest / ChatResponse mirror the backend's Pydantic models
// (be-myne, POST /chat). If the backend changes its shape, change these to match.

/** What we send to POST /chat. The backend accepts 1 to CHAT_MESSAGE_MAX_LENGTH characters. */
export interface ChatRequest {
  message: string
}

/** What POST /chat sends back. */
export interface ChatResponse {
  reply: string
}

/** Who wrote a message: the visitor ('user') or the AI ('assistant'). */
export type ChatRole = 'user' | 'assistant'

/** One bubble in the conversation. Only lives in the browser; the backend has no memory. */
export interface ChatMessage {
  /** Unique within this page visit. Used as the v-for key. */
  id: string
  role: ChatRole
  text: string
  createdAt: Date
}

/** Same limit as the backend's request model. Longer messages get a 422 error. */
export const CHAT_MESSAGE_MAX_LENGTH = 1000
