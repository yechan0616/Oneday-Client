import type { HomeSuggestion, Transaction } from '@oneday/api-types'

import { formatLongDay, today } from 'shared/lib/date'
import { ListButtonRow } from 'shared/ui/ListButtonRow/list-button-row.index'
import { ListSection } from 'shared/ui/ListSection/list-section.index'
import { Screen } from 'shared/ui/Screen/screen.index'
import { Failure, Loading } from 'shared/ui/StateView/state-view.index'
import { Text } from 'shared/ui/Text/text.index'

import { useHome } from '../../api/home-queries'
import { homeMessages } from '../../lib/messages'
import { MonthSummary } from '../MonthSummary/month-summary.index'
import { SummaryHeader } from '../SummaryHeader/summary-header.index'

import * as S from './today-summary.styled'

type TodaySummaryProps = {
  renderRow: (transaction: Transaction) => React.ReactNode
  renderSuggestion: (month: string, suggestion: HomeSuggestion) => React.ReactNode
  onViewAll: () => void
  onAdd: () => void
  onSetBudget: () => void
}

export function TodaySummary({
  renderRow,
  renderSuggestion,
  onViewAll,
  onAdd,
  onSetBudget,
}: TodaySummaryProps) {
  const query = useHome()

  const renderBody = () => {
    if (query.isPending) return <Loading />
    if (query.isError) return <Failure error={query.error} onRetry={() => void query.refetch()} />
    const { today: day, month, budget, suggestion } = query.data
    const isEmpty = day.transactions.length === 0
    return (
      <>
        <ListSection
          header={<SummaryHeader spent={day.expense} count={day.count} isEmpty={isEmpty} />}
        >
          {day.transactions.map(renderRow)}
          {isEmpty && <ListButtonRow label={homeMessages.addTransaction} onPress={onAdd} />}
          {day.hasMore && <ListButtonRow label={homeMessages.viewAll} onPress={onViewAll} />}
        </ListSection>
        <MonthSummary
          month={month}
          budget={budget ?? null}
          canSetBudget={!budget && !suggestion}
          onSetBudget={onSetBudget}
        />
        {suggestion && renderSuggestion(month.month, suggestion)}
      </>
    )
  }

  return (
    <Screen isRefreshing={query.isRefetching} onRefresh={() => void query.refetch()}>
      <S.Subtitle>
        <Text variant='subheadline' tone='secondary'>
          {formatLongDay(query.data?.date ?? today())}
        </Text>
      </S.Subtitle>
      {renderBody()}
    </Screen>
  )
}
