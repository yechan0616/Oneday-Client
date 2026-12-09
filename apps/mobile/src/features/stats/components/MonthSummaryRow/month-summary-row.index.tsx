import { formatBalance, formatWon } from 'shared/lib/money'
import { ListRow } from 'shared/ui/ListRow/list-row.index'

import { useMonthStats } from '../../api/stats-queries'
import { statsMessages } from '../../lib/messages'

type MonthSummaryRowProps = {
  month: string
  onPress: () => void
}

export function MonthSummaryRow({ month, onPress }: MonthSummaryRowProps) {
  const stats = useMonthStats(month)
  if (!stats.data) return null
  const { income, expense, balance } = stats.data
  return (
    <ListRow
      title={statsMessages.spent(formatWon(expense))}
      subtitle={statsMessages.summary(formatWon(income), formatBalance(balance))}
      onPress={onPress}
    />
  )
}
