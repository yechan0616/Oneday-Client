import { SymbolView } from 'expo-symbols'

export type IconName = 'chevron.right' | 'chevron.left' | 'checkmark' | 'gearshape'

type IconProps = {
  name: IconName
  size: number
  color: string
  weight?: 'regular' | 'semibold'
}

export function Icon({ name, size, color, weight = 'regular' }: IconProps) {
  return <SymbolView name={name} size={size} tintColor={color} weight={weight} />
}
