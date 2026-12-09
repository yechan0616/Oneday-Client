// iOS 26 system colors (light values from the Figma Oneday variables).
export const lightColor = {
  label: {
    primary: '#000000',
    secondary: '#3C3C4399',
    tertiary: '#3C3C434D',
  },
  bg: {
    primary: '#FFFFFF',
    grouped: '#F2F2F7',
    groupedCell: '#FFFFFF',
  },
  separator: '#E6E6E6',
  fill: {
    pressed: '#EDEDED',
  },
  accent: {
    blue: '#0088FF',
    green: '#34C759',
    red: '#FF3B30',
  },
}

export const darkColor: typeof lightColor = {
  label: {
    primary: '#FFFFFF',
    secondary: '#EBEBF599',
    tertiary: '#EBEBF54D',
  },
  bg: {
    primary: '#000000',
    grouped: '#000000',
    groupedCell: '#1C1C1E',
  },
  separator: '#38383A',
  fill: {
    pressed: '#2C2C2E',
  },
  accent: {
    blue: '#0091FF',
    green: '#30D158',
    red: '#FF453A',
  },
}
