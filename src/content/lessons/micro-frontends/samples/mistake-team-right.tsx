import { lazy } from 'react'
import type { DayProps } from './contract'
import { Excursions } from './excursions/excursions'

// One app and one release. What is large still loads later.
const Tables = lazy(async () => ({
  default: (await import('./restaurant/tables')).Tables,
}))

export const Day = ({ day }: { day: DayProps }) => (
  <>
    <Tables {...day} />
    <Excursions {...day} />
  </>
)
