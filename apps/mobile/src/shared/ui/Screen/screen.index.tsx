import { RefreshControl } from 'react-native'

import * as S from './screen.styled'

type ScreenProps = {
  children: React.ReactNode
  isGrouped?: boolean
  isRefreshing?: boolean
  onRefresh?: () => void
}

// The large-title header and tab bar inset the scroll view on their own.
export function Screen({
  children,
  isGrouped = false,
  isRefreshing = false,
  onRefresh,
}: ScreenProps) {
  return (
    <S.Scroll
      $isGrouped={isGrouped}
      contentInsetAdjustmentBehavior='automatic'
      keyboardShouldPersistTaps='handled'
      refreshControl={
        onRefresh && <RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} />
      }
    >
      <S.Content>{children}</S.Content>
    </S.Scroll>
  )
}
