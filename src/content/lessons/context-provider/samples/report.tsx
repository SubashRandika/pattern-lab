import { UnitContext } from './units'
import { Temperature } from './temperature'
import { cities } from './weather'

/** Sent to the national weather office, which wants Celsius, whatever the page shows. */
export function Report() {
  return (
    <UnitContext value="celsius">
      <section aria-label="Report">
        <h2>Report for the weather office</h2>
        {cities.map((city) => <Temperature key={city.name} celsius={city.celsius} />)}
      </section>
    </UnitContext>
  )
}
