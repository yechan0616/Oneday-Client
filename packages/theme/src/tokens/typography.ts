// iOS text styles; the font family is the system font (SF Pro on iOS).
type TextStyle = {
  fontSize: number
  lineHeight: number
  letterSpacing: number
  fontWeight: '400' | '600' | '700'
}

const style = (
  fontSize: number,
  lineHeight: number,
  letterSpacing: number,
  fontWeight: TextStyle['fontWeight'],
): TextStyle => ({ fontSize, lineHeight, letterSpacing, fontWeight })

export const text = {
  largeTitle: style(34, 41, 0.4, '700'),
  title3: style(20, 25, -0.45, '600'),
  headline: style(17, 22, -0.43, '600'),
  body: style(17, 22, -0.43, '400'),
  subheadline: style(15, 20, -0.23, '400'),
  footnote: style(13, 18, -0.08, '400'),
} as const
