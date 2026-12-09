import { useTheme } from '@emotion/react'
import { useMemo } from 'react'
import { ActivityIndicator, RefreshControl, SectionList } from 'react-native'

import type { Transaction } from '@oneday/api-types'

import { dayOf, formatMonth, formatShortDay } from 'shared/lib/date'
import { Icon } from 'shared/ui/Icon/icon.index'
import { Empty, Failure, Loading } from 'shared/ui/StateView/state-view.index'
import { Text } from 'shared/ui/Text/text.index'

import { useMonthTransactions } from '../../api/transaction-queries'
import { transactionMessages } from '../../lib/messages'
import { TransactionRow } from '../TransactionRow/transaction-row.index'

import * as S from './timeline-list.styled'

type DaySection = { day: string; data: Transaction[] }

const groupByDay = (items: Transaction[]) =>
  items.reduce<DaySection[]>((sections, item) => {
    const day = dayOf(item.occurredAt)
    const last = sections.at(-1)
    if (last?.day === day) last.data.push(item)
    else sections.push({ day, data: [item] })
    return sections
  }, [])

type TimelineListProps = {
  month: string
  summary: React.ReactNode
  renderDayTotal: (day: string) => React.ReactNode
  canGoNext: boolean
  onChangeMonth: (amount: number) => void
  onOpen: (transaction: Transaction) => void
  onAdd: () => void
}

export function TimelineList({
  month,
  summary,
  renderDayTotal,
  canGoNext,
  onChangeMonth,
  onOpen,
  onAdd,
}: TimelineListProps) {
  const theme = useTheme()
  const query = useMonthTransactions(month)
  const sections = useMemo(
    () => groupByDay(query.data?.pages.flatMap((page) => page.items) ?? []),
    [query.data],
  )

  const header = (
    <>
      <S.Subtitle>
        <Text variant='subheadline' tone='secondary'>
          {formatMonth(month)}
        </Text>
        <S.MonthButtons>
          <S.MonthButton
            onPress={() => onChangeMonth(-1)}
            accessibilityRole='button'
            accessibilityLabel={transactionMessages.previousMonth}
          >
            <Icon name='chevron.left' size={theme.size.chevron} color={theme.color.accent.blue} />
          </S.MonthButton>
          <S.MonthButton
            onPress={() => onChangeMonth(1)}
            disabled={!canGoNext}
            accessibilityRole='button'
            accessibilityLabel={transactionMessages.nextMonth}
          >
            <Icon
              name='chevron.right'
              size={theme.size.chevron}
              color={canGoNext ? theme.color.accent.blue : theme.color.label.tertiary}
            />
          </S.MonthButton>
        </S.MonthButtons>
      </S.Subtitle>
      {summary}
    </>
  )

  const renderEmpty = () => {
    if (query.isPending) return <Loading />
    if (query.isError) return <Failure error={query.error} onRetry={() => void query.refetch()} />
    return (
      <Empty
        message={transactionMessages.emptyMonth}
        actionLabel={transactionMessages.addFirst}
        onAction={onAdd}
      />
    )
  }

  return (
    <S.Wrapper>
      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        contentInsetAdjustmentBehavior='automatic'
        stickySectionHeadersEnabled={false}
        ListHeaderComponent={header}
        ListEmptyComponent={renderEmpty}
        ListFooterComponent={
          <S.Footer>{query.isFetchingNextPage && <ActivityIndicator />}</S.Footer>
        }
        renderSectionHeader={({ section }) => (
          <S.SectionHeader>
            <Text variant='headline' accessibilityRole='header'>
              {formatShortDay(section.day)}
            </Text>
            {renderDayTotal(section.day)}
          </S.SectionHeader>
        )}
        renderItem={({ item }) => <TransactionRow transaction={item} onPress={onOpen} />}
        ItemSeparatorComponent={S.Separator}
        onEndReached={() => {
          if (query.hasNextPage && !query.isFetchingNextPage) void query.fetchNextPage()
        }}
        refreshControl={
          <RefreshControl
            refreshing={query.isRefetching && !query.isFetchingNextPage}
            onRefresh={() => void query.refetch()}
          />
        }
      />
    </S.Wrapper>
  )
}
