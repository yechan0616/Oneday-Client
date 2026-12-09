import { useTheme } from '@emotion/react'
import * as AppleAuthentication from 'expo-apple-authentication'
import { useEffect, useState } from 'react'
import { ActivityIndicator, useColorScheme } from 'react-native'

import { env } from 'shared/lib/env'
import { errorMessage, messages } from 'shared/lib/messages'
import { Text } from 'shared/ui/Text/text.index'

import { SignInCanceled, useAppleSignIn, useDevSignIn } from '../../api/use-sign-in'
import { authMessages } from '../../lib/messages'

import * as S from './sign-in.styled'

function useAppleAvailable() {
  const [isAvailable, setIsAvailable] = useState(false)
  useEffect(() => {
    void AppleAuthentication.isAvailableAsync().then(setIsAvailable)
  }, [])
  return isAvailable
}

export function SignIn() {
  const theme = useTheme()
  const scheme = useColorScheme()
  const isAppleAvailable = useAppleAvailable()
  const appleSignIn = useAppleSignIn()
  const devSignIn = useDevSignIn()
  const isPending = appleSignIn.isPending || devSignIn.isPending
  const appleError = appleSignIn.error instanceof SignInCanceled ? null : appleSignIn.error
  const error = appleError ?? devSignIn.error

  return (
    <S.Wrapper>
      <S.Intro>
        <Text variant='largeTitle' accessibilityRole='header'>
          {messages.appName}
        </Text>
        <Text variant='subheadline' tone='secondary'>
          {authMessages.tagline}
        </Text>
      </S.Intro>
      <S.Actions>
        {error && (
          <Text variant='footnote' tone='danger' isCentered>
            {errorMessage(error)}
          </Text>
        )}
        {isPending && <ActivityIndicator />}
        {isAppleAvailable && (
          <AppleAuthentication.AppleAuthenticationButton
            buttonType={AppleAuthentication.AppleAuthenticationButtonType.SIGN_IN}
            buttonStyle={
              scheme === 'dark'
                ? AppleAuthentication.AppleAuthenticationButtonStyle.WHITE
                : AppleAuthentication.AppleAuthenticationButtonStyle.BLACK
            }
            cornerRadius={theme.radius.cell}
            style={{ height: theme.size.buttonRow }}
            onPress={() => !isPending && appleSignIn.mutate()}
          />
        )}
        {env.isDevSignInEnabled && (
          <S.DemoButton
            onPress={() => devSignIn.mutate()}
            disabled={isPending}
            accessibilityRole='button'
          >
            <Text tone='link'>{authMessages.demo}</Text>
          </S.DemoButton>
        )}
      </S.Actions>
    </S.Wrapper>
  )
}
