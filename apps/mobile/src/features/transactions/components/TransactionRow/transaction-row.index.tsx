import type { Transaction } from '@oneday/api-types'

import { categoryName } from 'shared/lib/category-name'
import { formatTime } from 'shared/lib/date'
import { formatAmount } from 'shared/ui/AmountText/amount-text.index'
import { ListRow } from 'shared/ui/ListRow/list-row.index'

type TransactionRowProps = {
  transaction: Transaction
  onPress: (transaction: Transaction) => void
}

export function TransactionRow({ transaction, onPress }: TransactionRowProps) {
  const category = categoryName(transaction.category)
  const isIncome = transaction.type === 'income'
  return (
    <ListRow
      title={transaction.title ?? category}
      subtitle={transaction.title ? category : formatTime(transaction.occurredAt)}
      detail={formatAmount(transaction.amount, isIncome)}
      detailTone={isIncome ? 'positive' : 'secondary'}
      onPress={() => onPress(transaction)}
    />
  )
}
