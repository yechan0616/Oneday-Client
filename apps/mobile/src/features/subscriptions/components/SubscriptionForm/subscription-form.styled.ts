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

export const Field = styled.TextInput(({ theme }) => ({
  ...theme.text.body,
  minHeight: theme.size.buttonRow,
  color: theme.color.label.primary,
  paddingHorizontal: theme.space.screen,
  paddingVertical: theme.space.rowVertical,
}))

export const Row = styled.View(({ theme }) => ({
  minHeight: theme.size.buttonRow,
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  paddingHorizontal: theme.space.screen,
}))

export const DayInput = styled.TextInput(({ theme }) => ({
  ...theme.text.body,
  minWidth: theme.size.touch,
  minHeight: theme.size.touch,
  color: theme.color.accent.blue,
  textAlign: 'right',
}))

export const Message = styled.View(({ theme }) => ({
  paddingHorizontal: theme.space.screen,
}))
