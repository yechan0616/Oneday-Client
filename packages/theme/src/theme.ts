import { darkColor, lightColor } from './tokens/color'
import { radius, size, space } from './tokens/layout'
import { text } from './tokens/typography'

export const lightTheme = {
  color: lightColor,
  text,
  space,
  radius,
  size,
}

export type AppTheme = typeof lightTheme

export const darkTheme: AppTheme = { ...lightTheme, color: darkColor }
