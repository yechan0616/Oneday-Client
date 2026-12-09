import styled from '@emotion/native'

export const Scroll = styled.ScrollView<{ $isGrouped: boolean }>(({ theme, $isGrouped }) => ({
  flex: 1,
  backgroundColor: $isGrouped ? theme.color.bg.grouped : theme.color.bg.primary,
}))

export const Content = styled.View(({ theme }) => ({
  paddingBottom: theme.size.sectionHeader,
}))
