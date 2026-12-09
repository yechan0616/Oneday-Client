import { DateTimePickerAndroid } from '@react-native-community/datetimepicker'

import { formatShortDay, formatTime, dayOf } from 'shared/lib/date'

import { Text } from '../Text/text.index'
import type { DateFieldProps } from './date-field.types'

import * as S from './date-field.styled'

// Android has no combined picker: pick the date, then the time.
export function DateField({ value, mode = 'datetime', maximumDate, onChange }: DateFieldProps) {
  const handlePress = () =>
    DateTimePickerAndroid.open({
      value,
      mode: 'date',
      maximumDate,
      onValueChange: (_, date) => {
        if (mode === 'date') return onChange(date)
        DateTimePickerAndroid.open({
          value: date,
          mode: 'time',
          onValueChange: (__, time) => onChange(time),
        })
      },
    })

  return (
    <S.Button onPress={handlePress} accessibilityRole='button'>
      <Text tone='link'>
        {formatShortDay(dayOf(value))}
        {mode === 'datetime' && ` ${formatTime(value.toISOString())}`}
      </Text>
    </S.Button>
  )
}
