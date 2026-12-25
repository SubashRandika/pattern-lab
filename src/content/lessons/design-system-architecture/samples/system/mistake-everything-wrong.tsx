// system/date-field.tsx
type Props = {
  value: string
  onValueChange: (day: string) => void
  office?: 'passports' | 'parking' | 'weddings'
  passportReady?: string
  parkingZone?: number
}

export function DateField({ value, onValueChange, ...props }: Props) {
  const { office, passportReady, parkingZone } = props
  const label = office === 'passports' ? 'Pick up on'
    : office === 'weddings' ? 'Your day'
    : `Valid from, zone ${parkingZone}`
  return (
    <label>
      {label}
      <input type="date" value={value}
        min={office === 'passports' ? passportReady : undefined}
        onChange={(e) => onValueChange(e.target.value)} />
    </label>
  )
}
