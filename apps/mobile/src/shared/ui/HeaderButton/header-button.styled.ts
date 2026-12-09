import styled from '@emotion/native'

export const Button = styled.Pressable(({ theme }) => ({
  minWidth: theme.size.touch,
  minHeight: theme.size.touch,
  alignItems: 'center',
  justifyContent: 'center',
}))
