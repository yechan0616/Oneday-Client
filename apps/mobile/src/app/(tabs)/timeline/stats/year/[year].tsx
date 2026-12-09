import { Stack, useLocalSearchParams } from 'expo-router'

import { YearStatsView } from 'features/stats'

export default function YearStatsScreen() {
  const { year } = useLocalSearchParams<{ year: string }>()

  return (
    <>
      <Stack.Screen options={{ title: year }} />
      <YearStatsView year={year} />
    </>
  )
}
