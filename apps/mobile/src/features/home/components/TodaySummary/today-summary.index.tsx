import type { Transaction } from '@oneday/api-types'

import { formatLongDay, today } from 'shared/lib/date'
import { ListButtonRow } from 'shared/ui/ListButtonRow/list-button-row.index'
import { ListSection } from 'shared/ui/ListSection/list-section.index'
import { Screen } from 'shared/ui/Screen/screen.index'
import { Failure, Loading } from 'shared/ui/StateView/state-view.index'
import { Text } from 'shared/ui/Text/text.index'

import { TODAY_ROWS, useToday } from '../../api/home-queries'
import { homeMessages } from '../../lib/messages'
import { SummaryHeader } from '../SummaryHeader/summary-header.index'

import * as S from './today-summary.styled'

type TodaySummaryProps = {
  renderRow: (transaction: Transaction) => React.ReactNode
  onViewAll: () => void
  onAdd: () => void
}

export function TodaySummary({ renderRow, onViewAll, onAdd }: TodaySummaryProps) {
  const query = useToday()

  const renderBody = () => {
    if (query.isPending) return <Loading />
    if (query.isError) return <Failure error={query.error} onRetry={() => void query.refetch()} />
    const { spent, count, items } = query.data
    return (
      <ListSection header={<SummaryHeader spent={spent} count={count} />}>
        {items.map(renderRow)}
        {count === 0 && <ListButtonRow label={homeMessages.addTransaction} onPress={onAdd} />}
        {count > TODAY_ROWS && <ListButtonRow label={homeMessages.viewAll} onPress={onViewAll} />}
      </ListSection>
    )
  }

  return (
    <Screen isRefreshing={query.isRefetching} onRefresh={() => void query.refetch()}>
      <S.Subtitle>
        <Text variant='subheadline' tone='secondary'>
          {formatLongDay(query.data?.day ?? today())}
        </Text>
      </S.Subtitle>
      {renderBody()}
    </Screen>
  )
}
