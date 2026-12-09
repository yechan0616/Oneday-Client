import { Children, Fragment, isValidElement } from 'react'

import { Text } from '../Text/text.index'

import * as S from './list-section.styled'

type ListSectionProps = {
  header?: React.ReactNode
  footer?: string
  isInset?: boolean
  children: React.ReactNode
}

export function ListSection({ header, footer, isInset = false, children }: ListSectionProps) {
  const rows = Children.toArray(children).filter(isValidElement)
  return (
    <S.Section $isInset={isInset}>
      {header && <S.Header>{header}</S.Header>}
      <S.Group $isInset={isInset}>
        {rows.map((row, index) => (
          <Fragment key={row.key ?? index}>
            {index > 0 && <S.Separator />}
            {row}
          </Fragment>
        ))}
      </S.Group>
      {footer && (
        <S.Footer>
          <Text variant='footnote' tone='secondary'>
            {footer}
          </Text>
        </S.Footer>
      )}
    </S.Section>
  )
}
