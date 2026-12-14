import { use } from 'react'
import { UnitContext } from './units'
import { format, type Unit } from './weather'

type Props = { celsius: number; unit?: Unit }

/** Shows a temperature in the unit of the page, unless the caller names one. */
export function Temperature({ celsius, unit }: Props) {
  const shown = unit ?? use(UnitContext)
  return <p>{format(celsius, shown)}</p>
}
