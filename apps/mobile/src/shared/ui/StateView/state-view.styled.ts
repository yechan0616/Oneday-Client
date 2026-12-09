import styled from '@emotion/native'

export const Wrapper = styled.View(({ theme }) => ({
  alignSelf: 'stretch',
  alignItems: 'center',
  justifyContent: 'center',
  gap: theme.space.stack,
  paddingHorizontal: theme.space.screen,
  paddingVertical: theme.size.sectionHeader,
}))

export const Button = styled.Pressable(({ theme }) => ({
  minHeight: theme.size.touch,
  justifyContent: 'center',
  paddingHorizontal: theme.space.screen,
}))
