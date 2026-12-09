export type DateFieldProps = {
  value: Date
  mode?: 'date' | 'datetime'
  maximumDate?: Date
  onChange: (date: Date) => void
}
