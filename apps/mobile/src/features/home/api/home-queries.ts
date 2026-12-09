import { useQuery } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import { AppState } from 'react-native'

import type { Home } from '@oneday/api-types'

import { apiFetch } from 'shared/api/client'
import { today } from 'shared/lib/date'

import { homeKeys } from './keys'

// Coming back after midnight refetches, and the server answers for the new Seoul day.
function useSeoulToday() {
  const [day, setDay] = useState(today)
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') setDay(today())
    })
    return () => subscription.remove()
  }, [])
  return day
}

export function useHome() {
  const day = useSeoulToday()
  return useQuery({
    queryKey: homeKeys.today(day),
    queryFn: () => apiFetch<Home>('/api/v1/home'),
  })
}
