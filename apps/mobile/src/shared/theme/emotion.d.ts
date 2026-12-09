import '@emotion/react'
import type { AppTheme } from '@oneday/theme'

declare module '@emotion/react' {
  export interface Theme extends AppTheme {}
}
