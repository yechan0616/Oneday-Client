import type { HomeSuggestion } from '@oneday/api-types'

import { errorMessage } from 'shared/lib/messages'
import { formatWon } from 'shared/lib/money'
import { ListButtonRow } from 'shared/ui/ListButtonRow/list-button-row.index'
import { ListSection } from 'shared/ui/ListSection/list-section.index'
import { Text } from 'shared/ui/Text/text.index'

import { useAcceptSuggestion, useDismissSuggestion } from '../../api/budget-queries'
import { budgetMessages } from '../../lib/messages'

type SuggestionBannerProps = {
  month: string
  suggestion: HomeSuggestion
}

export function SuggestionBanner({ month, suggestion }: SuggestionBannerProps) {
  const accept = useAcceptSuggestion(month)
  const dismiss = useDismissSuggestion(month)
  const isBusy = accept.isPending || dismiss.isPending
  const error = accept.error ?? dismiss.error

  return (
    <ListSection
      header={
        <>
          <Text variant='headline' isNumeric>
            {budgetMessages.suggestion(formatWon(suggestion.amount))}
          </Text>
          <Text variant='subheadline' tone='secondary'>
            {budgetMessages.suggestionReason}
          </Text>
        </>
      }
      footer={error ? errorMessage(error, budgetMessages.problems) : undefined}
    >
      <ListButtonRow
        label={budgetMessages.accept}
        isDisabled={isBusy}
        onPress={() => accept.mutate()}
      />
      <ListButtonRow
        label={budgetMessages.dismiss}
        isDisabled={isBusy}
        onPress={() => dismiss.mutate()}
      />
    </ListSection>
  )
}
