import { categoryName } from 'shared/lib/category-name'
import { formatMonth } from 'shared/lib/date'
import { formatBalance, formatWon } from 'shared/lib/money'
import { BarRow } from 'shared/ui/BarRow/bar-row.index'
import { ListRow } from 'shared/ui/ListRow/list-row.index'
import { ListSection } from 'shared/ui/ListSection/list-section.index'
import { Screen } from 'shared/ui/Screen/screen.index'
import { Failure, Loading } from 'shared/ui/StateView/state-view.index'
import { Text } from 'shared/ui/Text/text.index'

import { useMonthStats } from '../../api/stats-queries'
import { statsMessages } from '../../lib/messages'
import { DailyChart } from '../DailyChart/daily-chart.index'

import * as S from './month-stats-view.styled'

type MonthStatsViewProps = {
  month: string
  onOpenYear: (year: string) => void
}

const header = (label: string) => (
  <Text variant='headline' accessibilityRole='header'>
    {label}
  </Text>
)

export function MonthStatsView({ month, onOpenYear }: MonthStatsViewProps) {
  const query = useMonthStats(month)
  const year = month.slice(0, 4)

  const renderBody = () => {
    if (query.isPending) return <Loading />
    if (query.isError) return <Failure error={query.error} onRetry={() => void query.refetch()} />
    const { income, expense, balance, byCategory, daily } = query.data
    const top = byCategory[0]?.amount ?? 0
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
        <ListSection
          header={header(statsMessages.byCategory)}
          footer={byCategory.length === 0 ? statsMessages.noSpending : undefined}
        >
          {byCategory.map((share) => (
            <BarRow
              key={share.category.id}
              label={categoryName(share.category)}
              value={formatWon(share.amount)}
              note={statsMessages.percent(share.percent)}
              ratio={top === 0 ? 0 : share.amount / top}
            />
          ))}
        </ListSection>
        <ListSection header={header(statsMessages.daily)}>
          <DailyChart days={daily} />
        </ListSection>
        <ListSection>
          <ListRow title={statsMessages.thisYear(year)} onPress={() => onOpenYear(year)} />
        </ListSection>
      </>
    )
  }

  return (
    <Screen isRefreshing={query.isRefetching} onRefresh={() => void query.refetch()}>
      <S.Subtitle>
        <Text variant='subheadline' tone='secondary'>
          {formatMonth(month)}
        </Text>
      </S.Subtitle>
      {renderBody()}
    </Screen>
  )
}
