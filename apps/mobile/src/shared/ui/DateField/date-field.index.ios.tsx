import DateTimePicker from '@react-native-community/datetimepicker'

import type { DateFieldProps } from './date-field.types'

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
