import { formatWon } from 'shared/lib/money'
import { Text } from 'shared/ui/Text/text.index'

import { homeMessages } from '../../lib/messages'

type SummaryHeaderProps = {
  spent: number
  count: number
  isEmpty: boolean
}

export function SummaryHeader({ spent, count, isEmpty }: SummaryHeaderProps) {
  return (
    <>
      <Text variant='headline' tone='secondary' accessibilityRole='header'>
        <Text variant='headline' isNumeric>
          {formatWon(spent)}
        </Text>
        {homeMessages.spentToday}
      </Text>
      <Text variant='subheadline' tone='secondary'>
        {isEmpty ? homeMessages.noTransactions : homeMessages.count(count)}
      </Text>
    </>
  )
}
