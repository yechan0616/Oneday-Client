import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { randomUUID } from 'expo-crypto'
import { useState } from 'react'

import type { Transaction, TransactionPage, WriteTransactionRequest } from '@oneday/api-types'

import { apiFetch } from 'shared/api/client'
import { monthRange } from 'shared/lib/date'

import { invalidateMoney } from './invalidate'
import { transactionKeys } from './keys'

const PAGE_SIZE = 50

export function useMonthTransactions(month: string) {
  return useInfiniteQuery({
    queryKey: transactionKeys.month(month),
    queryFn: ({ pageParam }) =>
      apiFetch<TransactionPage>('/api/v1/transactions', {
        query: { ...monthRange(month), page: pageParam, size: PAGE_SIZE },
      }),
    initialPageParam: 0,
    getNextPageParam: (last) => (last.page + 1 < last.totalPages ? last.page + 1 : undefined),
  })
}

export function useTransaction(id: string) {
  return useQuery({
    queryKey: transactionKeys.detail(id),
    queryFn: () => apiFetch<Transaction>(`/api/v1/transactions/${id}`),
  })
}

// One key per open form, so a retried save never creates a second transaction.
export function useCreateTransaction() {
  const queryClient = useQueryClient()
  const [idempotencyKey] = useState(randomUUID)
  return useMutation({
    mutationFn: (body: WriteTransactionRequest) =>
      apiFetch<Transaction>('/api/v1/transactions', {
        method: 'POST',
        body,
        headers: { 'Idempotency-Key': idempotencyKey },
      }),
    onSuccess: () => invalidateMoney(queryClient),
  })
}

export function useUpdateTransaction(id: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (body: WriteTransactionRequest) =>
      apiFetch<Transaction>(`/api/v1/transactions/${id}`, { method: 'PUT', body }),
    onSuccess: () => invalidateMoney(queryClient),
  })
}

export function useDeleteTransaction(id: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: () => apiFetch<void>(`/api/v1/transactions/${id}`, { method: 'DELETE' }),
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: transactionKeys.detail(id) })
      return invalidateMoney(queryClient)
    },
  })
}
