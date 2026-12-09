import styled from '@emotion/native'

export const Row = styled.View(({ theme }) => ({
  gap: theme.space.inline * 2,
  paddingHorizontal: theme.space.screen,
  paddingVertical: theme.space.rowVertical,
}))

export const Line = styled.View(({ theme }) => ({
  flexDirection: 'row',
  justifyContent: 'space-between',
  gap: theme.space.screen,
}))

export const Track = styled.View(({ theme }) => ({
  height: theme.size.progress,
  borderRadius: theme.size.progress / 2,
  backgroundColor: theme.color.separator,
  overflow: 'hidden',
}))

export const Fill = styled.View<{ $ratio: number }>(({ theme, $ratio }) => ({
  width: `${$ratio * 100}%`,
  height: '100%',
  borderRadius: theme.size.progress / 2,
  backgroundColor: theme.color.accent.blue,
}))
