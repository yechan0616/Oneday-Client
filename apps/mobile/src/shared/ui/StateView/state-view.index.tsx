import { ActivityIndicator } from 'react-native'

import { errorMessage, messages } from 'shared/lib/messages'

import { Text } from '../Text/text.index'

import * as S from './state-view.styled'

export function Loading() {
  return (
    <S.Wrapper>
      <ActivityIndicator />
    </S.Wrapper>
  )
}

type EmptyProps = {
  message: string
  actionLabel?: string
  onAction?: () => void
}

export function Empty({ message, actionLabel, onAction }: EmptyProps) {
  return (
    <S.Wrapper>
      <Text variant='subheadline' tone='secondary' isCentered>
        {message}
      </Text>
      {actionLabel && onAction && (
        <S.Button onPress={onAction} accessibilityRole='button'>
          <Text tone='link'>{actionLabel}</Text>
        </S.Button>
      )}
    </S.Wrapper>
  )
}

type FailureProps = {
  error: Error
  onRetry: () => void
  domain?: Record<string, string>
}

export function Failure({ error, onRetry, domain }: FailureProps) {
  return (
    <Empty
      message={errorMessage(error, domain)}
      actionLabel={messages.common.retry}
      onAction={onRetry}
    />
  )
}
