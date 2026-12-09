import { useRouter } from 'expo-router'

import { TodaySummary } from 'features/home'
import { TransactionRow } from 'features/transactions'

export default function TodayScreen() {
  const router = useRouter()

  return (
    <TodaySummary
      renderRow={(transaction) => (
        <TransactionRow
          key={transaction.id}
          transaction={transaction}
          onPress={({ id }) => router.push({ pathname: '/transactions/[id]', params: { id } })}
        />
      )}
      onViewAll={() => router.navigate('/timeline')}
      onAdd={() => router.push('/transactions/new')}
    />
  )
}
