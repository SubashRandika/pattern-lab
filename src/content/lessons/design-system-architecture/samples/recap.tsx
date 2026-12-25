import { DateField } from './system'

type Props = { day: string; setDay: (day: string) => void }

/** Only the wedding office needs it, so it stays with the weddings. */
export function WeddingDay({ day, setDay }: Props) {
  return (
    <DateField label="Your day" value={day} onValueChange={setDay}
      hint="We marry people on Fridays and Saturdays." />
  )
}
