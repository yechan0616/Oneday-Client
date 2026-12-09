import NativeSegmentedControl, {
  type SegmentedControlProps as NativeProps,
} from '@react-native-segmented-control/segmented-control'

// The package's mixin class typing does not satisfy React 19 JSX types.
const Control = NativeSegmentedControl as unknown as React.ComponentType<NativeProps>

type SegmentedControlProps<T extends string> = {
  options: readonly { value: T; label: string }[]
  value: T
  onChange: (value: T) => void
}

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
}: SegmentedControlProps<T>) {
  return (
    <Control
      values={options.map((option) => option.label)}
      selectedIndex={options.findIndex((option) => option.value === value)}
      onChange={(event) => {
        const next = options[event.nativeEvent.selectedSegmentIndex]
        if (next) onChange(next.value)
      }}
    />
  )
}
