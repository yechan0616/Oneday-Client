import styled from '@emotion/native'

export const AmountInput = styled.TextInput(({ theme }) => ({
  ...theme.text.title3,
  fontVariant: ['tabular-nums'],
  minHeight: theme.size.row,
  color: theme.color.label.primary,
  paddingHorizontal: theme.space.screen,
}))

export const Progress = styled.View(({ theme }) => ({
  gap: theme.space.inline * 2,
  paddingHorizontal: theme.space.screen,
  paddingVertical: theme.space.rowVertical,
}))
