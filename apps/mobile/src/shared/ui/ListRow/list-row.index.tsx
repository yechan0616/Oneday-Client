import { useTheme } from '@emotion/react'

import { Icon, type IconName } from '../Icon/icon.index'
import { Text } from '../Text/text.index'
import type { TextTone } from '../Text/text.styled'

import * as S from './list-row.styled'

type ListRowProps = {
  title: string
  subtitle?: string | null
  detail?: string | null
  detailTone?: TextTone
  accessory?: IconName | null
  onPress?: () => void
}

export function ListRow({
  title,
  subtitle,
  detail,
  detailTone = 'secondary',
  accessory = 'chevron.right',
  onPress,
}: ListRowProps) {
  const theme = useTheme()
  return (
    <S.Row
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole={onPress ? 'button' : undefined}
      style={({ pressed }) => pressed && { backgroundColor: theme.color.fill.pressed }}
    >
      <S.Body>
        <Text numberOfLines={1}>{title}</Text>
        {subtitle ? (
          <Text variant='subheadline' tone='secondary' numberOfLines={1}>
            {subtitle}
          </Text>
        ) : null}
      </S.Body>
      {detail ? (
        <Text tone={detailTone} isNumeric>
          {detail}
        </Text>
      ) : null}
      {accessory && (
        <Icon
          name={accessory}
          size={theme.size.chevron}
          color={accessory === 'checkmark' ? theme.color.accent.blue : theme.color.label.tertiary}
          weight='semibold'
        />
      )}
    </S.Row>
  )
}
