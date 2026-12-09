import DateTimePicker from '@react-native-community/datetimepicker'

type DateFieldProps = {
  value: Date
  mode?: 'date' | 'datetime'
  maximumDate?: Date
  onChange: (date: Date) => void
}

export function DateField({ value, mode = 'datetime', maximumDate, onChange }: DateFieldProps) {
  return (
    <DateTimePicker
      value={value}
      mode={mode}
      display='compact'
      timeZoneName='Asia/Seoul'
      maximumDate={maximumDate}
      onValueChange={(_, date) => onChange(date)}
    />
  )
}
