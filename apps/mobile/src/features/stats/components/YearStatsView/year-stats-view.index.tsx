import { formatShortMonth } from 'shared/lib/date'
import { formatBalance, formatWon } from 'shared/lib/money'
import { BarRow } from 'shared/ui/BarRow/bar-row.index'
import { ListRow } from 'shared/ui/ListRow/list-row.index'
import { ListSection } from 'shared/ui/ListSection/list-section.index'
import { Screen } from 'shared/ui/Screen/screen.index'
import { Failure, Loading } from 'shared/ui/StateView/state-view.index'
import { Text } from 'shared/ui/Text/text.index'

import { useYearStats } from '../../api/stats-queries'
import { statsMessages } from '../../lib/messages'

type YearStatsViewProps = {
  year: string
}

const header = (label: string) => (
  <Text variant='headline' accessibilityRole='header'>
    {label}
  </Text>
)

export function YearStatsView({ year }: YearStatsViewProps) {
  const query = useYearStats(year)

  const renderBody = () => {
    if (query.isPending) return <Loading />
    if (query.isError) return <Failure error={query.error} onRetry={() => void query.refetch()} />
    const { income, expense, balance, months } = query.data
    const max = Math.max(...months.map((month) => month.expense), 0)
    return (
      <>
        <ListSection header={header(statsMessages.totals)}>
          <ListRow
            title={statsMessages.income}
            detail={formatWon(income)}
            detailTone='positive'
            accessory={null}
          />
          <ListRow title={statsMessages.expense} detail={formatWon(expense)} accessory={null} />
          <ListRow title={statsMessages.balance} detail={formatBalance(balance)} accessory={null} />
        </ListSection>
        <ListSection header={header(statsMessages.months)}>
          {months.map((month) => (
            <BarRow
              key={month.month}
              label={formatShortMonth(month.month)}
              value={formatWon(month.expense)}
              ratio={max === 0 ? 0 : month.expense / max}
            />
          ))}
        </ListSection>
      </>
    )
  }

  return (
    <Screen isRefreshing={query.isRefetching} onRefresh={() => void query.refetch()}>
      {renderBody()}
    </Screen>
  )
}
