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

type HeaderItems = { left?: HeaderItem[]; right?: HeaderItem[] }

// Native iOS bar buttons, which iOS 26 draws as Liquid Glass.
export const headerItemsOptions = ({ left, right }: HeaderItems) => ({
  ...(left && { unstable_headerLeftItems: () => left.map(toNativeItem) }),
  ...(right && { unstable_headerRightItems: () => right.map(toNativeItem) }),
})
