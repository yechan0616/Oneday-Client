import type { MonthStats } from '@oneday/api-types'

import { formatWon } from 'shared/lib/money'

import { statsMessages } from '../../lib/messages'

import * as S from './daily-chart.styled'

type DailyChartProps = {
  days: MonthStats['daily']
}

export function DailyChart({ days }: DailyChartProps) {
  const max = Math.max(...days.map((day) => day.expense), 0)
  return (
    <S.Chart accessible accessibilityLabel={statsMessages.dailyLabel(formatWon(max))}>
      {days.map((day) => (
        <S.Column key={day.date}>
          <S.Bar $ratio={max === 0 ? 0 : day.expense / max} />
        </S.Column>
      ))}
    </S.Chart>
  )
}
