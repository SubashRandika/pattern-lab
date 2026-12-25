// offices/passports/pick-up-date.tsx
import { DateField } from '../../system'

type Props = {
  ready: string
  value: string
  onValueChange: (day: string) => void
}

export function PickUpDate({ ready, ...field }: Props) {
  const hint = `Your passport is ready on ${ready}.`
  return <DateField label="Pick up on" min={ready} hint={hint} {...field} />
}
