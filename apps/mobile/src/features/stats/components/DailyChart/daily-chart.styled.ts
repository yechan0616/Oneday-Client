import styled from '@emotion/native'

export const Chart = styled.View(({ theme }) => ({
  height: theme.size.sectionHeader * 2,
  flexDirection: 'row',
  alignItems: 'flex-end',
  gap: theme.size.progress / 2,
  paddingHorizontal: theme.space.screen,
  paddingVertical: theme.space.rowVertical,
}))

export const Column = styled.View({
  flex: 1,
  height: '100%',
  justifyContent: 'flex-end',
})

export const Bar = styled.View<{ $ratio: number }>(({ theme, $ratio }) => ({
  height: `${Math.max($ratio * 100, 1)}%`,
  borderRadius: theme.size.progress / 2,
  backgroundColor: $ratio === 0 ? theme.color.separator : theme.color.accent.blue,
}))
