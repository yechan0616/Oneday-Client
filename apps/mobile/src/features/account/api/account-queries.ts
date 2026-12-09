import { useMutation, useQuery } from '@tanstack/react-query'

import type { User } from '@oneday/api-types'

import { apiFetch } from 'shared/api/client'

import { accountKeys } from './keys'

export function useMe() {
  return useQuery({
    queryKey: accountKeys.me,
    queryFn: () => apiFetch<User>('/api/v1/me'),
  })
}

export function useDeleteAccount(onDeleted: () => void) {
  return useMutation({
    mutationFn: () => apiFetch<void>('/api/v1/me', { method: 'DELETE' }),
    onSuccess: onDeleted,
  })
}
