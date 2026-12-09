import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import type { Budget, BudgetSuggestion } from '@oneday/api-types'

import { apiFetch } from 'shared/api/client'

import { budgetKeys } from './keys'

const refreshBudget = (queryClient: ReturnType<typeof useQueryClient>) =>
  Promise.all([
    queryClient.invalidateQueries({ queryKey: budgetKeys.all }),
    queryClient.invalidateQueries({ queryKey: ['home'] }),
  ])

export function useBudget(month: string) {
  return useQuery({
    queryKey: budgetKeys.month(month),
    queryFn: () => apiFetch<Budget>(`/api/v1/budgets/${month}`),
  })
}

export function useSuggestion(month: string) {
  return useQuery({
    queryKey: budgetKeys.suggestion(month),
    queryFn: () => apiFetch<BudgetSuggestion>(`/api/v1/budgets/${month}/suggestion`),
  })
}

export function useSetBudget(month: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (amount: number) =>
      apiFetch<Budget>(`/api/v1/budgets/${month}`, { method: 'PUT', body: { amount } }),
    onSuccess: () => refreshBudget(queryClient),
  })
}

export function useRemoveBudget(month: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: () => apiFetch<void>(`/api/v1/budgets/${month}`, { method: 'DELETE' }),
    onSuccess: () => refreshBudget(queryClient),
  })
}

export function useAcceptSuggestion(month: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: () =>
      apiFetch<Budget>(`/api/v1/budgets/${month}/suggestion/accept`, { method: 'POST' }),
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
