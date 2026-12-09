import type { Home } from '@oneday/api-types'

import { formatWon } from 'shared/lib/money'
import { ListButtonRow } from 'shared/ui/ListButtonRow/list-button-row.index'
import { ListRow } from 'shared/ui/ListRow/list-row.index'
import { ListSection } from 'shared/ui/ListSection/list-section.index'
import { ProgressBar } from 'shared/ui/ProgressBar/progress-bar.index'
import { Text } from 'shared/ui/Text/text.index'

import { homeMessages } from '../../lib/messages'

import * as S from './month-summary.styled'

type MonthSummaryProps = {
  month: Home['month']
  budget: Home['budget']
  canSetBudget: boolean
  onSetBudget: () => void
}

export function MonthSummary({ month, budget, canSetBudget, onSetBudget }: MonthSummaryProps) {
  return (
    <ListSection
      header={
        <Text variant='headline' accessibilityRole='header'>
          {homeMessages.thisMonth}
        </Text>
      }
    >
      <ListRow title={homeMessages.monthSpent} detail={formatWon(month.expense)} accessory={null} />
      {budget && (
        <S.Budget>
          <Text variant='subheadline' tone='secondary' isNumeric>
            {homeMessages.budgetOf(formatWon(budget.spent), formatWon(budget.amount))}
          </Text>
          <ProgressBar
            percent={budget.progressPercent}
            accessibilityLabel={homeMessages.budgetProgress(budget.progressPercent)}
          />
          <Text variant='footnote' tone={budget.remaining < 0 ? 'danger' : 'secondary'} isNumeric>
            {budget.remaining < 0
              ? homeMessages.over(formatWon(-budget.remaining))
              : homeMessages.left(formatWon(budget.remaining))}
          </Text>
        </S.Budget>
      )}
      {canSetBudget && <ListButtonRow label={homeMessages.setBudget} onPress={onSetBudget} />}
    </ListSection>
  )
}
