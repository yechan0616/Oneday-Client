import styled from '@emotion/native'
import { SafeAreaView } from 'react-native-safe-area-context'

export const Wrapper = styled(SafeAreaView)(({ theme }) => ({
  flex: 1,
  paddingHorizontal: theme.space.screen,
  backgroundColor: theme.color.bg.primary,
}))

export const Intro = styled.View(({ theme }) => ({
  flex: 1,
  alignItems: 'center',
  justifyContent: 'center',
  gap: theme.space.inline,
}))

export const Actions = styled.View(({ theme }) => ({
  gap: theme.space.stack,
  paddingBottom: theme.space.section,
}))

export const DemoButton = styled.Pressable(({ theme }) => ({
  minHeight: theme.size.buttonRow,
  alignItems: 'center',
  justifyContent: 'center',
}))
