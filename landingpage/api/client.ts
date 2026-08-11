import qs from 'qs'

const BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || 'https://api.holisticvn.com.au'
const API_KEY = process.env.NEXT_PUBLIC_API_KEY || ''

export interface FetchOptions extends RequestInit {
  params?: Record<string, unknown>
}

/**
 * Base fetch client để gọi API chung, tự động ghép BASE_URL và Header
 */
export const fetchClient = async <T = unknown>(
  endpoint: string,
  options: FetchOptions = {}
): Promise<T> => {
  const { params, headers, ...restOptions } = options

  const baseUrl = BASE_URL.endsWith('/') ? BASE_URL.slice(0, -1) : BASE_URL
  let url = `${baseUrl}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`

  if (params) {
    const searchParams = qs.stringify(params, { encodeValuesOnly: true })
    url += `?${searchParams}`
  }

  const defaultHeaders: Record<string, string> = {
    'Content-Type': 'application/json',
  }

  if (API_KEY) {
    defaultHeaders['Authorization'] = `Bearer ${API_KEY}`
  }

  const response = await fetch(url, {
    headers: {
      ...defaultHeaders,
      ...headers,
    },
    ...restOptions,
  })

  if (!response.ok) {
    throw new Error(
      `API call failed: ${response.statusText} (${response.status})`
    )
  }

  return response.json()
}
