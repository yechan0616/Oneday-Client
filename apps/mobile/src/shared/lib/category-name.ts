import { categoryNames } from './messages'

type NamedCategory = { key?: string | null; name?: string | null }

export const categoryName = ({ key, name }: NamedCategory) =>
  name ?? (key ? categoryNames[key] : undefined) ?? key ?? ''
