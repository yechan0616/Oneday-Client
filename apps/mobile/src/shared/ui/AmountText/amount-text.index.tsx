import { formatWon } from 'shared/lib/money'

import { Text } from '../Text/text.index'
import type { TextVariant } from '../Text/text.styled'

type AmountTextProps = {
  amount: number
  isIncome?: boolean
  variant?: TextVariant
  tone?: 'primary' | 'secondary'
  isEmphasized?: boolean
}

export const formatAmount = (amount: number, isIncome = false) =>
  isIncome ? `+${formatWon(amount)}` : formatWon(amount)

export function AmountText({
  amount,
  isIncome = false,
  variant = 'body',
  tone = 'primary',
  isEmphasized = false,
}: AmountTextProps) {
  return (
    <Text
      variant={variant}
      tone={isIncome ? 'positive' : tone}
      isEmphasized={isEmphasized}
      isNumeric
    >
      {formatAmount(amount, isIncome)}
    </Text>
  )
}
