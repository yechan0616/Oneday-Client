import styled from '@emotion/native'

export const Row = styled.Pressable(({ theme }) => ({
  minHeight: theme.size.buttonRow,
  justifyContent: 'center',
  paddingHorizontal: theme.space.screen,
}))
