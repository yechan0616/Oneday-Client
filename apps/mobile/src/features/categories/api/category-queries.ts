import { useQuery } from '@tanstack/react-query'

import type { Category } from '@oneday/api-types'

import { apiFetch } from 'shared/api/client'

import { categoryKeys } from './keys'

export function useCategories() {
  return useQuery({
    queryKey: categoryKeys.all,
    queryFn: () => apiFetch<Category[]>('/api/v1/categories'),
  })
}
