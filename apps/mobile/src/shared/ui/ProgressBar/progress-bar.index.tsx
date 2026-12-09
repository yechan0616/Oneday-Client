import * as S from './progress-bar.styled'

type ProgressBarProps = {
  percent: number
  accessibilityLabel: string
}

const FULL = 100

export function ProgressBar({ percent, accessibilityLabel }: ProgressBarProps) {
  const isOver = percent > FULL
  return (
    <S.Track
      accessibilityRole='progressbar'
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={{ min: 0, max: FULL, now: Math.min(percent, FULL) }}
    >
      <S.Fill $percent={Math.min(percent, FULL)} $isOver={isOver} />
    </S.Track>
  )
}
