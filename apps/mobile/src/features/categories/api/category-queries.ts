import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import type { Category, CreateCategoryRequest, UpdateCategoryRequest } from '@oneday/api-types'

import { apiFetch } from 'shared/api/client'

import { categoryKeys } from './keys'

export function useCategories() {
  return useQuery({
    queryKey: categoryKeys.all,
    queryFn: () => apiFetch<Category[]>('/api/v1/categories'),
  })
}

// Category names show up in every list, so anything that lists them refetches.
const refreshCategories = (queryClient: ReturnType<typeof useQueryClient>) =>
  Promise.all(
    [categoryKeys.all, ['transactions'], ['home'], ['stats'], ['subscriptions']].map((queryKey) =>
      queryClient.invalidateQueries({ queryKey }),
    ),
  )

export function useCreateCategory() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (body: CreateCategoryRequest) =>
      apiFetch<Category>('/api/v1/categories', { method: 'POST', body }),
    onSuccess: () => refreshCategories(queryClient),
  })
}

export function useUpdateCategory() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, ...body }: UpdateCategoryRequest & { id: string }) =>
      apiFetch<Category>(`/api/v1/categories/${id}`, { method: 'PATCH', body }),
    onSuccess: () => refreshCategories(queryClient),
  })
}

export function useDeleteCategory() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => apiFetch<void>(`/api/v1/categories/${id}`, { method: 'DELETE' }),
    onSuccess: () => refreshCategories(queryClient),
  })
}
