import { useRouter } from 'expo-router'
import { useState } from 'react'

import { TimelineList } from 'features/transactions'
import { currentMonth, shiftMonth } from 'shared/lib/date'

export default function TimelineScreen() {
  const router = useRouter()
  const [month, setMonth] = useState(currentMonth)

  return (
    <TimelineList
      month={month}
      canGoNext={month < currentMonth()}
      onChangeMonth={(amount) => setMonth((value) => shiftMonth(value, amount))}
      onOpen={({ id }) => router.push({ pathname: '/transactions/[id]', params: { id } })}
      onAdd={() => router.push('/transactions/new')}
    />
  )
}
