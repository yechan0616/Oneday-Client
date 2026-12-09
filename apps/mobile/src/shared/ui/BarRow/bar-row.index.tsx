import { Text } from '../Text/text.index'

import * as S from './bar-row.styled'

type BarRowProps = {
  label: string
  value: string
  ratio: number
  note?: string
}

// A labelled row with a proportional bar, for shares and totals without a chart library.
export function BarRow({ label, value, ratio, note }: BarRowProps) {
  return (
    <S.Row accessibilityLabel={note ? `${label}, ${value}, ${note}` : `${label}, ${value}`}>
      <S.Line>
        <Text numberOfLines={1}>{label}</Text>
        <Text tone='secondary' isNumeric>
          {note ? `${value} · ${note}` : value}
        </Text>
      </S.Line>
      <S.Track>
        <S.Fill $ratio={Math.max(0, Math.min(ratio, 1))} />
      </S.Track>
    </S.Row>
  )
}
