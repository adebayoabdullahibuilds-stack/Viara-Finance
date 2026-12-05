import { afterEach, describe, expect, it, vi } from 'vitest'
import { authFetch } from './api'

describe('authFetch', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('refreshes once and retries a request after a 401', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({
        status: 401,
        ok: false,
        json: () => Promise.resolve({ error: { message: 'Expired.' } }),
      })
      .mockResolvedValueOnce({
        status: 200,
        ok: true,
        json: () => Promise.resolve({ value: 'ready' }),
      })
    vi.stubGlobal('fetch', fetchMock)
    const refresh = vi.fn().mockResolvedValue('new-access')

    await expect(authFetch('/private/', 'old-access', {}, refresh)).resolves.toEqual({
      value: 'ready',
    })
    expect(refresh).toHaveBeenCalledOnce()
    expect(fetchMock).toHaveBeenCalledTimes(2)
    expect(fetchMock.mock.calls[1][1]?.headers).toMatchObject({
      Authorization: 'Bearer new-access',
    })
  })

  it('does not retry repeatedly when the refreshed request is unauthorized', async () => {
    const response = {
      status: 401,
      ok: false,
      json: () => Promise.resolve({ error: { message: 'Sign in again.' } }),
    }
    const fetchMock = vi.fn().mockResolvedValue(response)
    vi.stubGlobal('fetch', fetchMock)

    await expect(
      authFetch('/private/', 'old-access', {}, vi.fn().mockResolvedValue('new-access')),
    ).rejects.toThrow('Sign in again.')
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })
})
