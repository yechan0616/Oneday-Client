import { useTheme } from '@emotion/react'
import { QueryClientProvider } from '@tanstack/react-query'
import { SplashScreen, Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { useEffect } from 'react'
import { SafeAreaProvider } from 'react-native-safe-area-context'

import { SessionProvider, useSession } from 'features/auth'
import { queryClient } from 'shared/api/query-client'
import { useSheetOptions } from 'shared/lib/navigation'
import { ThemeProvider } from 'shared/theme/theme-provider'

void SplashScreen.preventAutoHideAsync()

function RootStack() {
  const theme = useTheme()
  const sheetOptions = useSheetOptions()
  const { session, isReady } = useSession()
  const isSignedIn = session !== null

  useEffect(() => {
    if (isReady) void SplashScreen.hideAsync()
  }, [isReady])

  if (!isReady) return null

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: theme.color.bg.primary },
      }}
    >
      <Stack.Protected guard={!isSignedIn}>
        <Stack.Screen name='sign-in' />
      </Stack.Protected>
      <Stack.Protected guard={isSignedIn}>
        <Stack.Screen name='(tabs)' />
        <Stack.Screen name='transactions/new' options={sheetOptions} />
        <Stack.Screen name='transactions/[id]' options={sheetOptions} />
        <Stack.Screen name='settings' options={{ presentation: 'modal' }} />
      </Stack.Protected>
    </Stack>
  )
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <QueryClientProvider client={queryClient}>
          <SessionProvider>
            <StatusBar style='auto' />
            <RootStack />
          </SessionProvider>
        </QueryClientProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  )
}
