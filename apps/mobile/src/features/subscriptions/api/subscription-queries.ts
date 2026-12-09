import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import type {
  Subscription,
  SubscriptionPayment,
  SubscriptionSummary,
  WriteSubscriptionRequest,
} from '@oneday/api-types'

import { apiFetch } from 'shared/api/client'

import { subscriptionKeys } from './keys'

// Paying creates or deletes a transaction, so every money total moves with it.
const MONEY_ROOTS = [subscriptionKeys.all, ['transactions'], ['home'], ['stats'], ['budgets']]

const refreshMoney = (queryClient: ReturnType<typeof useQueryClient>) =>
  Promise.all(MONEY_ROOTS.map((queryKey) => queryClient.invalidateQueries({ queryKey })))

export function useSubscriptions() {
  return useQuery({
    queryKey: subscriptionKeys.list(),
    queryFn: () => apiFetch<Subscription[]>('/api/v1/subscriptions'),
  })
}

export function useSubscription(id: string) {
  return useQuery({
    queryKey: subscriptionKeys.detail(id),
    queryFn: () => apiFetch<Subscription>(`/api/v1/subscriptions/${id}`),
  })
}

export function useSubscriptionSummary(month: string) {
  return useQuery({
    queryKey: subscriptionKeys.summary(month),
    queryFn: () =>
      apiFetch<SubscriptionSummary>('/api/v1/subscriptions/summary', { query: { month } }),
  })
}

export function usePayments(month: string) {
  return useQuery({
    queryKey: subscriptionKeys.payments(month),
    queryFn: () =>
      apiFetch<SubscriptionPayment[]>('/api/v1/subscription-payments', { query: { month } }),
  })
}

export function useTogglePayment(month: string) {
  const queryClient = useQueryClient()
  const key = subscriptionKeys.payments(month)
  return useMutation({
    mutationFn: ({ id, paid }: { id: string; paid: boolean }) =>
      apiFetch<unknown>(`/api/v1/subscription-payments/${id}/pay`, {
        method: paid ? 'POST' : 'DELETE',
      }),
    onMutate: async ({ id, paid }) => {
      await queryClient.cancelQueries({ queryKey: key })
      const previous = queryClient.getQueryData<SubscriptionPayment[]>(key)
      queryClient.setQueryData<SubscriptionPayment[]>(key, (payments) =>
        payments?.map((payment) => (payment.id === id ? { ...payment, paid } : payment)),
      )
      return { previous }
    },
    onError: (_, __, context) => queryClient.setQueryData(key, context?.previous),
    onSettled: () => refreshMoney(queryClient),
  })
}

export function useCreateSubscription() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (body: WriteSubscriptionRequest) =>
      apiFetch<Subscription>('/api/v1/subscriptions', { method: 'POST', body }),
    onSuccess: () => refreshMoney(queryClient),
  })
}

export function useUpdateSubscription(id: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (body: WriteSubscriptionRequest) =>
      apiFetch<Subscription>(`/api/v1/subscriptions/${id}`, { method: 'PUT', body }),
    onSuccess: () => refreshMoney(queryClient),
  })
}

export function useDeleteSubscription(id: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: () => apiFetch<void>(`/api/v1/subscriptions/${id}`, { method: 'DELETE' }),
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: subscriptionKeys.detail(id) })
      return refreshMoney(queryClient)
    },
  })
}
