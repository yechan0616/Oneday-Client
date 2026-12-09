import { useTheme } from '@emotion/react'

// iOS 26 large-title header; the system draws the Liquid Glass bar and scroll edge effect.
export function useStackOptions() {
  const theme = useTheme()
  return {
    headerLargeTitleEnabled: true,
    headerTransparent: true,
    headerShadowVisible: false,
    headerLargeTitleShadowVisible: false,
    headerTintColor: theme.color.label.primary,
    headerBackButtonDisplayMode: 'minimal' as const,
    contentStyle: { backgroundColor: theme.color.bg.primary },
  }
}

export function useSheetOptions() {
  const theme = useTheme()
  return {
    presentation: 'formSheet' as const,
    sheetAllowedDetents: [1],
    sheetGrabberVisible: true,
    headerShown: true,
    headerTransparent: false,
    headerShadowVisible: false,
    headerStyle: { backgroundColor: theme.color.bg.grouped },
    headerTintColor: theme.color.label.primary,
    contentStyle: { backgroundColor: theme.color.bg.grouped },
  }
}
