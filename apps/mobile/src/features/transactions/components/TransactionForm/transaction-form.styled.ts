import styled from '@emotion/native'

export const Scroll = styled.ScrollView(({ theme }) => ({
  flex: 1,
  backgroundColor: theme.color.bg.grouped,
}))

export const Content = styled.View(({ theme }) => ({
  gap: theme.space.section,
  paddingTop: theme.space.section,
  paddingBottom: theme.size.sectionHeader,
}))

export const Segment = styled.View(({ theme }) => ({
  paddingHorizontal: theme.space.screen,
}))

export const AmountInput = styled.TextInput(({ theme }) => ({
  ...theme.text.largeTitle,
  fontVariant: ['tabular-nums'],
  color: theme.color.label.primary,
  textAlign: 'center',
  paddingHorizontal: theme.space.screen,
}))

export const Field = styled.TextInput(({ theme }) => ({
  ...theme.text.body,
  minHeight: theme.size.buttonRow,
  color: theme.color.label.primary,
  paddingHorizontal: theme.space.screen,
  paddingVertical: theme.space.rowVertical,
}))

export const DateRow = styled.View(({ theme }) => ({
  minHeight: theme.size.buttonRow,
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  paddingHorizontal: theme.space.screen,
}))

export const Message = styled.View(({ theme }) => ({
  paddingHorizontal: theme.space.screen,
}))
