import { useTheme } from '@emotion/react'

import { Text } from '../Text/text.index'

import * as S from './list-button-row.styled'

type ListButtonRowProps = {
  label: string
  tone?: 'link' | 'danger'
  isDisabled?: boolean
  onPress: () => void
}

export function ListButtonRow({
  label,
  tone = 'link',
  isDisabled = false,
  onPress,
}: ListButtonRowProps) {
  const theme = useTheme()
  return (
    <S.Row
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole='button'
      accessibilityState={{ disabled: isDisabled }}
      style={({ pressed }) => pressed && { backgroundColor: theme.color.fill.pressed }}
    >
      <Text tone={isDisabled ? 'tertiary' : tone}>{label}</Text>
    </S.Row>
  )
}
