import { useQuery } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import { AppState } from 'react-native'

import type { TransactionPage } from '@oneday/api-types'

import { apiFetch } from 'shared/api/client'
import { today } from 'shared/lib/date'

import { homeKeys } from './keys'

const MAX_TODAY = 100
export const TODAY_ROWS = 5

// Coming back after midnight shows the new day.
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

// Until the server has GET /home, today's spending is summed from today's transactions.
export function useToday() {
  const day = useSeoulToday()
  return useQuery({
    queryKey: homeKeys.today(day),
    queryFn: async () => {
      const page = await apiFetch<TransactionPage>('/api/v1/transactions', {
        query: { from: day, to: day, size: MAX_TODAY },
      })
      const spent = page.items
        .filter((item) => item.type === 'expense')
        .reduce((sum, item) => sum + item.amount, 0)
      return { day, spent, count: page.totalItems, items: page.items.slice(0, TODAY_ROWS) }
    },
  })
}
