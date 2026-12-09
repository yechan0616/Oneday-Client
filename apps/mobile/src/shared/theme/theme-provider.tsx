import { ThemeProvider as EmotionThemeProvider } from '@emotion/react'
import { useColorScheme } from 'react-native'

import { darkTheme, lightTheme } from '@oneday/theme'

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const scheme = useColorScheme()
  return (
    <EmotionThemeProvider theme={scheme === 'dark' ? darkTheme : lightTheme}>
      {children}
    </EmotionThemeProvider>
  )
}
