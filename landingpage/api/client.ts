import qs from 'qs'

const configuredApiBaseUrl =
  process.env.NEXT_PUBLIC_API_URL || 'https://api.holisticvn.com.au'
const API_KEY = process.env.NEXT_PUBLIC_API_KEY || ''

/** Normalized CMS origin shared by API calls and CMS-hosted assets. */
export const apiBaseUrl = configuredApiBaseUrl.endsWith('/')
  ? configuredApiBaseUrl.slice(0, -1)
  : configuredApiBaseUrl

export const toApiUrl = (path: string) => {
  if (/^https?:\/\//i.test(path)) return path
  return `${apiBaseUrl}${path.startsWith('/') ? path : `/${path}`}`
}

export interface FetchOptions extends RequestInit {
  params?: Record<string, unknown>
}

/** Shared API client that applies the CMS base URL and authentication header. */
export const fetchClient = async <T = unknown>(
  endpoint: string,
  options: FetchOptions = {}
): Promise<T> => {
  const { params, headers, ...restOptions } = options
  let url = toApiUrl(endpoint)

  if (params) {
    const searchParams = qs.stringify(params, { encodeValuesOnly: true })
    if (searchParams) url += `${url.includes('?') ? '&' : '?'}${searchParams}`
  }

  const response = await fetch(url, {
    ...restOptions,
    headers: {
      'Content-Type': 'application/json',
      ...(API_KEY ? { Authorization: `Bearer ${API_KEY}` } : {}),
      ...headers,
    },
  })

  if (!response.ok)
    throw new Error(
      `API call failed: ${response.statusText} (${response.status})`
    )

  return response.json() as Promise<T>
}
