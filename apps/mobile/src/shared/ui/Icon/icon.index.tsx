import { SymbolView, type SymbolViewProps } from 'expo-symbols'

// SF Symbols on iOS, Material Symbols on Android.
const ICONS = {
  'chevron.right': 'chevron_right',
  'chevron.left': 'chevron_left',
  checkmark: 'check',
  gearshape: 'settings',
} as const

export type IconName = keyof typeof ICONS

type IconProps = {
  name: IconName
  size: number
  color: string
  weight?: 'regular' | 'semibold'
}

export function Icon({ name, size, color, weight = 'regular' }: IconProps) {
  const symbol = { ios: name, android: ICONS[name] } as SymbolViewProps['name']
  return <SymbolView name={symbol} size={size} tintColor={color} weight={weight} />
}
