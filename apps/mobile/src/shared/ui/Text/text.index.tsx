import type { TextProps as NativeTextProps } from 'react-native'

import * as S from './text.styled'

type TextProps = NativeTextProps & {
  variant?: S.TextVariant
  tone?: S.TextTone
  isEmphasized?: boolean
  isCentered?: boolean
  isNumeric?: boolean
}

export function Text({
  variant = 'body',
  tone = 'primary',
  isEmphasized = false,
  isCentered = false,
  isNumeric = false,
  ...props
}: TextProps) {
  return (
    <S.Text
      $variant={variant}
      $tone={tone}
      $isEmphasized={isEmphasized}
      $isCentered={isCentered}
      $isNumeric={isNumeric}
      {...props}
    />
  )
}
