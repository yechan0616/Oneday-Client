import type { Problem } from '@oneday/api-types'

import { env } from 'shared/lib/env'

type Query = Record<string, string | number | undefined>

type Options = {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  query?: Query
  body?: unknown
  headers?: Record<string, string>
}

export class ApiError extends Error {
  constructor(readonly problem: Problem) {
    super(`API request failed: ${problem.code}`)
  }

  get code() {
    return this.problem.code
  }
}

type AuthHooks = {
  getToken: () => string | null
  onUnauthorized: () => void
}

let auth: AuthHooks = { getToken: () => null, onUnauthorized: () => undefined }

export const configureApiAuth = (hooks: AuthHooks) => {
  auth = hooks
}

const toSearch = (query: Query = {}) => {
  const params = new URLSearchParams()
  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== '') params.set(key, String(value))
  })
  const search = params.toString()
  return search ? `?${search}` : ''
}

export async function apiFetch<T>(path: string, options: Options = {}): Promise<T> {
  const token = auth.getToken()
  const headers: Record<string, string> = { Accept: 'application/json', ...options.headers }
  if (token) headers.Authorization = `Bearer ${token}`
  if (options.body !== undefined) headers['Content-Type'] = 'application/json'

  let res: Response
  try {
    res = await fetch(`${env.apiUrl}${path}${toSearch(options.query)}`, {
      method: options.method ?? 'GET',
      headers,
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
    })
  } catch {
    throw new ApiError({ status: 0, code: 'NETWORK_ERROR' })
  }

  if (res.status === 401 && token) auth.onUnauthorized()
  if (!res.ok) {
    const problem = (await res.json().catch(() => null)) as Problem | null
    throw new ApiError(problem ?? { status: res.status, code: 'INTERNAL_ERROR' })
  }
  return (res.status === 204 ? undefined : await res.json()) as T
}
