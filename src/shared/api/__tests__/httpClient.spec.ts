// The HTTP client: base URL + JSON in/out, and every failure becomes a friendly ApiError.
// fetch is replaced with a fake (vi.stubGlobal), so no test makes a real network request.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ApiError, get, post } from '../httpClient'

const fakeFetch = vi.fn<typeof fetch>()

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

/** Runs the request and returns the ApiError it throws (fails the test if it doesn't throw one). */
async function catchApiError(request: Promise<unknown>): Promise<ApiError> {
  const error = await request.catch((caught: unknown) => caught)
  expect(error).toBeInstanceOf(ApiError)
  return error as ApiError
}

describe('httpClient', () => {
  beforeEach(() => {
    vi.stubEnv('VITE_API_BASE_URL', 'http://api.test/')
    vi.stubGlobal('fetch', fakeFetch)
    fakeFetch.mockReset()
  })

  afterEach(() => {
    vi.unstubAllEnvs()
    vi.unstubAllGlobals()
    vi.useRealTimers()
  })

  it('post() sends JSON to base URL + path and returns the JSON answer', async () => {
    fakeFetch.mockResolvedValue(jsonResponse({ reply: 'Hi!' }))

    const result = await post<{ message: string }, { reply: string }>('/chat', { message: 'Hey' })

    expect(result).toEqual({ reply: 'Hi!' })
    const [url, options] = fakeFetch.mock.calls[0]!
    expect(url).toBe('http://api.test/chat') // the trailing "/" in the env value is removed
    expect(options?.method).toBe('POST')
    expect(options?.body).toBe(JSON.stringify({ message: 'Hey' }))
  })

  it('get() sends no body', async () => {
    fakeFetch.mockResolvedValue(jsonResponse({ ok: true }))

    await get('/health')

    expect(fakeFetch.mock.calls[0]![1]?.body).toBeUndefined()
  })

  it('turns a non-2xx status into an ApiError with that status and a friendly message', async () => {
    fakeFetch.mockResolvedValue(jsonResponse({ detail: 'Traceback…' }, 500))

    const error = await catchApiError(post('/chat', {}))

    expect(error.status).toBe(500)
    expect(error.message).not.toContain('Traceback')
  })

  it('turns a network failure into an ApiError with status 0', async () => {
    fakeFetch.mockRejectedValue(new TypeError('Failed to fetch'))

    const error = await catchApiError(post('/chat', {}))

    expect(error.status).toBe(0)
    expect(error.message).toContain('Couldn’t reach the server')
  })

  it('gives up after 20 seconds with a timeout message', async () => {
    vi.useFakeTimers()
    // A fetch that never answers on its own, but rejects when it's aborted (like the real one).
    fakeFetch.mockImplementation(
      (_url, options) =>
        new Promise((_resolve, reject) => {
          options?.signal?.addEventListener('abort', () =>
            reject(new DOMException('', 'AbortError')),
          )
        }),
    )

    const request = catchApiError(post('/chat', {}))
    await vi.advanceTimersByTimeAsync(20_000)
    const error = await request

    expect(error.status).toBe(0)
    expect(error.message).toContain('took too long')
  })

  it('fails clearly when VITE_API_BASE_URL is missing', async () => {
    vi.stubEnv('VITE_API_BASE_URL', '')

    const error = await catchApiError(get('/health'))

    expect(error.message).toContain('VITE_API_BASE_URL')
    expect(fakeFetch).not.toHaveBeenCalled()
  })
})
