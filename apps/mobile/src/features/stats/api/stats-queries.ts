import { useQuery } from '@tanstack/react-query'

import type { MonthStats, YearStats } from '@oneday/api-types'

import { apiFetch } from 'shared/api/client'

import { statsKeys } from './keys'

export function useMonthStats(month: string) {
  return useQuery({
    queryKey: statsKeys.month(month),
    queryFn: () => apiFetch<MonthStats>(`/api/v1/stats/months/${month}`),
  })
}

export function useYearStats(year: string) {
  return useQuery({
    queryKey: statsKeys.year(year),
    queryFn: () => apiFetch<YearStats>(`/api/v1/stats/years/${year}`),
  })
}
