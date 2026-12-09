import { useMutation, useQueryClient } from '@tanstack/react-query'

import { apiFetch } from 'shared/api/client'

import { budgetKeys } from './keys'

const refreshBudget = (queryClient: ReturnType<typeof useQueryClient>) =>
  Promise.all([
    queryClient.invalidateQueries({ queryKey: budgetKeys.all }),
    queryClient.invalidateQueries({ queryKey: ['home'] }),
  ])

export function useAcceptSuggestion(month: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: () =>
      apiFetch<void>(`/api/v1/budgets/${month}/suggestion/accept`, { method: 'POST' }),
    onSuccess: () => refreshBudget(queryClient),
  })
}

export function useDismissSuggestion(month: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: () =>
      apiFetch<void>(`/api/v1/budgets/${month}/suggestion/dismiss`, { method: 'POST' }),
    onSuccess: () => refreshBudget(queryClient),
  })
}
