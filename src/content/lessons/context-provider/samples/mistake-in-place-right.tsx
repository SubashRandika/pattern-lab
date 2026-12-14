import { use } from 'react'
import { UnitContext, UnitProvider, useSetUnit } from './units'
import { format } from './weather'

export function App() {
  return (
    <UnitProvider>
      <UnitSwitch />
      <Temperature celsius={18} />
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
