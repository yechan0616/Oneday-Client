import { useTheme } from '@emotion/react'

import { Icon } from '../Icon/icon.index'
import { Text } from '../Text/text.index'

import * as S from './header-button.styled'

type HeaderItem = {
  label: string
  icon?: 'gearshape' | 'chevron.left' | 'chevron.right'
  isProminent?: boolean
  isDisabled?: boolean
  onPress: () => void
}

const toNativeItem = ({ label, icon, isProminent, isDisabled, onPress }: HeaderItem) => ({
  type: 'button' as const,
  label,
  icon: icon && { type: 'sfSymbol' as const, name: icon },
  variant: isProminent ? ('prominent' as const) : ('plain' as const),
  disabled: isDisabled,
  accessibilityLabel: label,
  onPress,
})

function FallbackButton({ label, icon, isDisabled, onPress }: HeaderItem) {
  const theme = useTheme()
  return (
    <S.Button
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole='button'
      accessibilityLabel={label}
    >
      {icon ? (
        <Icon name={icon} size={theme.text.body.fontSize} color={theme.color.label.primary} />
      ) : (
        <Text tone={isDisabled ? 'tertiary' : 'link'}>{label}</Text>
      )}
    </S.Button>
  )
}

type HeaderItems = { left?: HeaderItem[]; right?: HeaderItem[] }

// iOS draws native Liquid Glass bar buttons; Android falls back to plain buttons.
export const headerItemsOptions = ({ left, right }: HeaderItems) => ({
  ...(left && {
    unstable_headerLeftItems: () => left.map(toNativeItem),
    headerLeft: () => (
      <>
        {left.map((item) => (
          <FallbackButton key={item.label} {...item} />
        ))}
      </>
    ),
  }),
  ...(right && {
    unstable_headerRightItems: () => right.map(toNativeItem),
    headerRight: () => (
      <>
        {right.map((item) => (
          <FallbackButton key={item.label} {...item} />
        ))}
      </>
    ),
  }),
})
