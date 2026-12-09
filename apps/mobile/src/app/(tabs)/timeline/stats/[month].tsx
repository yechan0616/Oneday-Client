import { useLocalSearchParams, useRouter } from 'expo-router'

import { MonthStatsView } from 'features/stats'

export default function MonthStatsScreen() {
  const router = useRouter()
  const { month } = useLocalSearchParams<{ month: string }>()

  return (
    <MonthStatsView
      month={month}
      onOpenYear={(year) =>
        router.push({ pathname: '/timeline/stats/year/[year]', params: { year } })
      }
    />
  )
}
