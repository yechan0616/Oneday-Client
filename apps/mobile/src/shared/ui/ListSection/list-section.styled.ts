import styled from '@emotion/native'

type InsetProps = { $isInset: boolean }

export const Section = styled.View<InsetProps>(({ theme, $isInset }) => ({
  alignSelf: 'stretch',
  marginHorizontal: $isInset ? theme.space.screen : 0,
  marginBottom: theme.space.section,
}))

export const Header = styled.View(({ theme }) => ({
  minHeight: theme.size.sectionHeader,
  justifyContent: 'center',
  paddingHorizontal: theme.space.screen,
}))

export const Group = styled.View<InsetProps>(({ theme, $isInset }) => ({
  alignSelf: 'stretch',
  overflow: 'hidden',
  borderRadius: $isInset ? theme.radius.cell : 0,
  backgroundColor: $isInset ? theme.color.bg.groupedCell : 'transparent',
}))

export const Separator = styled.View(({ theme }) => ({
  height: 1,
  marginHorizontal: theme.space.screen,
  backgroundColor: theme.color.separator,
}))

export const Footer = styled.View(({ theme }) => ({
  paddingHorizontal: theme.space.screen,
  paddingTop: theme.space.inline * 2,
}))
