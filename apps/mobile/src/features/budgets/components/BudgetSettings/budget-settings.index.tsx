import { useTheme } from '@emotion/react'
import { useState } from 'react'
import { Alert } from 'react-native'

import { formatMonth } from 'shared/lib/date'
import { errorMessage, messages } from 'shared/lib/messages'
import { formatAmountInput, formatWon, isValidAmount, parseWon } from 'shared/lib/money'
import { ListButtonRow } from 'shared/ui/ListButtonRow/list-button-row.index'
import { ListSection } from 'shared/ui/ListSection/list-section.index'
import { ProgressBar } from 'shared/ui/ProgressBar/progress-bar.index'
import { Failure, Loading } from 'shared/ui/StateView/state-view.index'
import { Text } from 'shared/ui/Text/text.index'

import { useBudget, useRemoveBudget, useSetBudget, useSuggestion } from '../../api/budget-queries'
import { budgetMessages } from '../../lib/messages'
import { SuggestionBanner } from '../SuggestionBanner/suggestion-banner.index'

import * as S from './budget-settings.styled'

type BudgetSettingsProps = {
  month: string
}

export function BudgetSettings({ month }: BudgetSettingsProps) {
  const budget = useBudget(month)
  const suggestion = useSuggestion(month)
  const save = useSetBudget(month)
  const remove = useRemoveBudget(month)

  if (budget.isPending) return <Loading />
  if (budget.isError) return <Failure error={budget.error} onRetry={() => void budget.refetch()} />

  const current = budget.data
  const isBusy = save.isPending || remove.isPending
  const error = save.error ?? remove.error

  const confirmRemove = () =>
    Alert.alert(budgetMessages.removeConfirm, undefined, [
      { text: messages.common.cancel, style: 'cancel' },
      { text: messages.common.delete, style: 'destructive', onPress: () => remove.mutate() },
    ])

  return (
    <>
      <AmountEditor
        key={String(current.amount)}
        saved={current.amount ?? null}
        label={budgetMessages.amount(formatMonth(month))}
        footer={error ? errorMessage(error) : undefined}
        isBusy={isBusy}
        onSave={(amount) => save.mutate(amount)}
      />
      <ListSection isInset>
        {current.amount !== null && current.amount !== undefined ? (
          <S.Progress>
            <Text variant='subheadline' tone='secondary' isNumeric>
              {budgetMessages.spent(formatWon(current.spent), formatWon(current.amount))}
            </Text>
            <ProgressBar
              percent={current.progressPercent ?? 0}
              accessibilityLabel={budgetMessages.progress(current.progressPercent ?? 0)}
            />
          </S.Progress>
        ) : (
          <S.Progress>
            <Text variant='subheadline' tone='secondary'>
              {budgetMessages.noBudget}
            </Text>
          </S.Progress>
        )}
      </ListSection>
      {suggestion.data?.status === 'available' && suggestion.data.amount != null && (
        <SuggestionBanner month={month} amount={suggestion.data.amount} />
      )}
      {current.amount != null && (
        <ListSection isInset>
          <ListButtonRow
            label={budgetMessages.remove}
            tone='danger'
            isDisabled={isBusy}
            onPress={confirmRemove}
          />
        </ListSection>
      )}
    </>
  )
}

type AmountEditorProps = {
  saved: number | null
  label: string
  footer?: string
  isBusy: boolean
  onSave: (amount: number) => void
}

// Keyed by the saved amount, so a fresh server value restarts the input.
function AmountEditor({ saved, label, footer, isBusy, onSave }: AmountEditorProps) {
  const theme = useTheme()
  const [amount, setAmount] = useState(saved)
  const canSave = isValidAmount(amount) && amount !== saved && !isBusy

  return (
    <ListSection
      isInset
      header={
        <Text variant='footnote' tone='secondary'>
          {label}
        </Text>
      }
      footer={footer}
    >
      <S.AmountInput
        value={formatAmountInput(amount)}
        onChangeText={(text) => setAmount(parseWon(text))}
        placeholder={budgetMessages.amountPlaceholder}
        placeholderTextColor={theme.color.label.tertiary}
        keyboardType='number-pad'
        accessibilityLabel={label}
      />
      <ListButtonRow
        label={budgetMessages.save}
        isDisabled={!canSave}
        onPress={() => {
          if (isValidAmount(amount)) onSave(amount)
        }}
      />
    </ListSection>
  )
}
