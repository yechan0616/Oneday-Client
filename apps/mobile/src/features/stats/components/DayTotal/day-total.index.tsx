import { formatWon } from 'shared/lib/money'
import { Text } from 'shared/ui/Text/text.index'

import { useMonthStats } from '../../api/stats-queries'

type DayTotalProps = {
  day: string
}

// Shares the month stats query with the summary row, so it costs no extra request.
export function DayTotal({ day }: DayTotalProps) {
  const stats = useMonthStats(day.slice(0, 7))
  const expense = stats.data?.daily.find((total) => total.date === day)?.expense ?? 0
  if (expense === 0) return null
  return (
    <Text variant='subheadline' tone='secondary' isNumeric>
      {formatWon(expense)}
    </Text>
  )
}
