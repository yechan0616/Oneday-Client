import styled from '@emotion/native'

export const Track = styled.View(({ theme }) => ({
  height: theme.size.progress,
  borderRadius: theme.size.progress / 2,
  backgroundColor: theme.color.separator,
  overflow: 'hidden',
}))

export const Fill = styled.View<{ $percent: number; $isOver: boolean }>(
  ({ theme, $percent, $isOver }) => ({
    width: `${$percent}%`,
    height: '100%',
    borderRadius: theme.size.progress / 2,
    backgroundColor: $isOver ? theme.color.accent.red : theme.color.accent.blue,
  }),
)
