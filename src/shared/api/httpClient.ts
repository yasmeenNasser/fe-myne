// The one place the frontend talks HTTP to our backend (be-myne). Features never call fetch()
// directly: they call get() / post() from here, through their own api.ts.
// It adds the base URL, sends and reads JSON, stops waiting after 20 seconds, and turns every
// failure into an ApiError with a message that is safe to show to a visitor.

/** How long we wait for the server before giving up. LLM answers can be slow, so this is generous. */
const REQUEST_TIMEOUT_MS = 20_000

/**
 * The only error this client throws. `message` is friendly and can go straight into the UI.
 * `status` is the HTTP status code, or 0 when we never got an answer (offline, timeout, bad config).
 */
export class ApiError extends Error {
  readonly status: number

  constructor(status: number, message: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

/** Turns an HTTP error status into a sentence a visitor can understand. */
function friendlyMessageForStatus(status: number): string {
  if (status === 400 || status === 422) {
    return 'The server couldn’t accept that request. Please check what you sent and try again.'
  }
  if (status === 429) {
    return 'Too many requests right now. Please wait a moment and try again.'
  }
  if (status >= 500) {
    return 'The server is having trouble right now. Please try again in a moment.'
  }
  return `Something went wrong (error ${status}). Please try again.`
}

/** Reads the base URL from the env file and removes a trailing "/", so paths can start with "/". */
function getBaseUrl(): string {
  const baseUrl = import.meta.env.VITE_API_BASE_URL
  if (!baseUrl) {
    throw new ApiError(
      0,
      'The app isn’t set up to reach the server (VITE_API_BASE_URL is missing).',
    )
  }
  return baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl
}

/**
 * Sends one request and returns the parsed JSON body.
 * TRes is what we *expect* the server to send. TypeScript can't check that at runtime, so a
 * feature's api.ts should still check the fields it reads (see features/chat/api.ts).
 */
async function request<TRes>(method: 'GET' | 'POST', path: string, body?: unknown): Promise<TRes> {
  const url = `${getBaseUrl()}${path}`

  // AbortController is the browser's "cancel" button for fetch(). If the timer fires before the
  // server answers, we press it, and fetch() stops waiting and throws.
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

  const options: RequestInit = {
    method,
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    signal: controller.signal,
  }
  // Only POST has a body. A GET request with a body is invalid, and fetch() would refuse it.
  if (body !== undefined) {
    options.body = JSON.stringify(body)
  }

  try {
    const response = await fetch(url, options)

    // fetch() only throws when there's no answer at all. A 404 or 500 is still a "successful"
    // fetch, so we check the status ourselves.
    if (!response.ok) {
      throw new ApiError(response.status, friendlyMessageForStatus(response.status))
    }

    return (await response.json()) as TRes
  } catch (error) {
    // Already friendly (the !response.ok case above): pass it on unchanged.
    if (error instanceof ApiError) throw error

    if (controller.signal.aborted) {
      throw new ApiError(0, 'The server took too long to answer. Please try again.')
    }
    // response.json() throws a SyntaxError when the body isn't valid JSON.
    if (error instanceof SyntaxError) {
      throw new ApiError(0, 'The server sent an answer the app couldn’t read.')
    }
    // Anything else: offline, server not running, CORS blocked, wrong URL…
    throw new ApiError(0, 'Couldn’t reach the server. Check your connection and try again.')
  } finally {
    // Always stop the timer, so it can't abort a request that already finished.
    clearTimeout(timeoutId)
  }
}

/** GET a JSON resource. Example: `get<HealthResponse>('/health')`. */
export function get<TRes>(path: string): Promise<TRes> {
  return request<TRes>('GET', path)
}

/** POST a JSON body and read the JSON answer. Example: `post<ChatRequest, ChatResponse>('/chat', { message })`. */
export function post<TReq, TRes>(path: string, body: TReq): Promise<TRes> {
  return request<TRes>('POST', path, body)
}
