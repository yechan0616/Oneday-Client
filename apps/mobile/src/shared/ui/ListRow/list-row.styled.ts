import styled from '@emotion/native'

export const Row = styled.Pressable(({ theme }) => ({
  minHeight: theme.size.row,
  flexDirection: 'row',
  alignItems: 'center',
  gap: theme.space.screen,
  paddingHorizontal: theme.space.screen,
  paddingVertical: theme.space.rowVertical,
}))

export const Body = styled.View({
  flex: 1,
})
