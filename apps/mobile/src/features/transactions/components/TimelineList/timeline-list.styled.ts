import styled from '@emotion/native'

export const Wrapper = styled.View(({ theme }) => ({
  flex: 1,
  backgroundColor: theme.color.bg.primary,
}))

export const Subtitle = styled.View(({ theme }) => ({
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  paddingLeft: theme.space.screen,
}))

export const MonthButtons = styled.View({
  flexDirection: 'row',
})

export const MonthButton = styled.Pressable(({ theme }) => ({
  width: theme.size.touch,
  height: theme.size.touch,
  alignItems: 'center',
  justifyContent: 'center',
}))

export const SectionHeader = styled.View(({ theme }) => ({
  minHeight: theme.size.sectionHeader,
  flexDirection: 'row',
  alignItems: 'flex-end',
  justifyContent: 'space-between',
  paddingHorizontal: theme.space.screen,
  paddingBottom: theme.space.inline * 2,
  backgroundColor: theme.color.bg.primary,
}))

export const Separator = styled.View(({ theme }) => ({
  height: 1,
  marginHorizontal: theme.space.screen,
  backgroundColor: theme.color.separator,
}))

export const Footer = styled.View(({ theme }) => ({
  paddingBottom: theme.size.sectionHeader,
}))
