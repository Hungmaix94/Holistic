import { afterEach, describe, expect, it, vi } from 'vitest'
import { fetchClient, toApiUrl } from './client'

describe('API client', () => {
  afterEach(() => vi.restoreAllMocks())

  it('uses the shared base URL and preserves existing query parameters', async () => {
    const fetchMock = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(
        new Response(JSON.stringify({ ok: true }), { status: 200 })
      )

    await fetchClient('/api/global?populate=favicon', {
      params: { locale: 'en' },
    })

    expect(toApiUrl('/uploads/logo.svg')).toBe(
      'https://api.holisticvn.com.au/uploads/logo.svg'
    )
    expect(fetchMock).toHaveBeenCalledWith(
      'https://api.holisticvn.com.au/api/global?populate=favicon&locale=en',
      expect.any(Object)
    )
  })
})
