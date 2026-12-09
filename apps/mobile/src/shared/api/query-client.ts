import { QueryClient } from '@tanstack/react-query'

import { ApiError } from './client'

const MAX_RETRIES = 2
const STALE_TIME = 60_000

// 4xx answers will not change on retry; only network and server errors are retried.
const shouldRetry = (failureCount: number, error: Error) => {
  if (error instanceof ApiError && error.problem.status >= 400 && error.problem.status < 500) {
    return false
  }
  return failureCount < MAX_RETRIES
}

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: shouldRetry, staleTime: STALE_TIME },
  },
})
