// system/old-date-field.tsx
import { DateField } from './date-field'

type Props = { text: string; date: string; setDate: (day: string) => void }

/** @deprecated Use `DateField`. This one leaves in June 2027. */
export function OldDateField({ text, date, setDate }: Props) {
  return <DateField label={text} value={date} onValueChange={setDate} />
}
