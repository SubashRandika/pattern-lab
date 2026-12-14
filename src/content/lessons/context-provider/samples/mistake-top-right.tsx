import { use } from 'react'
import { UnitContext, UnitProvider, useSetUnit } from './units'
import { format } from './weather'

export function App({ draw }: { draw: () => void }) {
  return (
    <UnitProvider>
      <UnitSwitch />
      <Temperature celsius={18} />
      <RainChart draw={draw} />
    </UnitProvider>
  )
}

function UnitSwitch() {
  const setUnit = useSetUnit()
  return <button onClick={() => setUnit('fahrenheit')}>Show in °F</button>
}

function Temperature({ celsius }: { celsius: number }) {
  return <p>{format(celsius, use(UnitContext))}</p>
}

/** Slow to draw, and it shows millimetres of rain, so the unit does not matter to it. */
function RainChart({ draw }: { draw: () => void }) {
  draw()
  return <svg role="img" aria-label="Rain this week" />
}
