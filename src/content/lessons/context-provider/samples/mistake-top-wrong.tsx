import { use, useState } from 'react'
import { UnitContext } from './units'
import { format, type Unit } from './weather'

export function App({ draw }: { draw: () => void }) {
  const [unit, setUnit] = useState<Unit>('celsius')
  return (
    <UnitContext value={unit}>
      <button onClick={() => setUnit('fahrenheit')}>Show in °F</button>
      <Temperature celsius={18} />
      <RainChart draw={draw} />
    </UnitContext>
  )
}

function Temperature({ celsius }: { celsius: number }) {
  return <p>{format(celsius, use(UnitContext))}</p>
}

/** Slow to draw, and it shows millimetres of rain, so the unit does not matter to it. */
function RainChart({ draw }: { draw: () => void }) {
  draw()
  return <svg role="img" aria-label="Rain this week" />
}
