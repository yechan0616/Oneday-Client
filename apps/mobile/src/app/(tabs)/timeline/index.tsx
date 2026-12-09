import { useRouter } from 'expo-router'
import { useState } from 'react'

import { DayTotal, MonthSummaryRow } from 'features/stats'
import { TimelineList } from 'features/transactions'
import { currentMonth, shiftMonth } from 'shared/lib/date'

export default function TimelineScreen() {
  const router = useRouter()
  const [month, setMonth] = useState(currentMonth)

  return (
    <TimelineList
      month={month}
      summary={
        <MonthSummaryRow
          month={month}
          onPress={() => router.push({ pathname: '/timeline/stats/[month]', params: { month } })}
        />
      }
      renderDayTotal={(day) => <DayTotal day={day} />}
      canGoNext={month < currentMonth()}
      onChangeMonth={(amount) => setMonth((value) => shiftMonth(value, amount))}
      onOpen={({ id }) => router.push({ pathname: '/transactions/[id]', params: { id } })}
      onAdd={() => router.push('/transactions/new')}
    />
  )
}
