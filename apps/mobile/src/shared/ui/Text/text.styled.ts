import styled from '@emotion/native'

import type { AppTheme } from '@oneday/theme'

export type TextVariant = keyof AppTheme['text']
export type TextTone = 'primary' | 'secondary' | 'tertiary' | 'link' | 'positive' | 'danger'

const toneColor = (theme: AppTheme, tone: TextTone) => {
  if (tone === 'link') return theme.color.accent.blue
  if (tone === 'positive') return theme.color.accent.green
  if (tone === 'danger') return theme.color.accent.red
  return theme.color.label[tone]
}

type StyleProps = {
  $variant: TextVariant
  $tone: TextTone
  $isEmphasized: boolean
  $isCentered: boolean
  $isNumeric: boolean
}

export const Text = styled.Text<StyleProps>(
  ({ theme, $variant, $tone, $isEmphasized, $isCentered, $isNumeric }) => ({
    ...theme.text[$variant],
    ...($isEmphasized && { fontWeight: theme.text.headline.fontWeight }),
    ...($isNumeric && { fontVariant: ['tabular-nums' as const] }),
    color: toneColor(theme, $tone),
    textAlign: $isCentered ? 'center' : 'auto',
  }),
)
