import { Cabin } from './cabin'
import { Excursions } from './excursions/excursions'
import { Tables } from './restaurant/tables'
import type { DayProps } from './contract'

// Three teams, one app. It is released on Thursdays, when all are ready.
export function VoyagePage(day: DayProps) {
  return (
    <main>
      <h1>Your day at sea</h1>
      <Cabin guest={day.guest} />
      <Tables {...day} />
      <Excursions {...day} />
    </main>
  )
}
