import { createContext, use } from 'react'
import { format, type Unit } from './weather'

const settings: { unit: Unit } = { unit: 'celsius' }
const SettingsContext = createContext(settings)

export function App() {
  return (
    <SettingsContext value={settings}>
      <UnitSwitch />
      <Temperature celsius={18} />
    </SettingsContext>
  )
}

function UnitSwitch() {
  const settings = use(SettingsContext)
  return <button onClick={() => { settings.unit = 'fahrenheit' }}>Show in °F</button>
}

function Temperature({ celsius }: { celsius: number }) {
  return <p>{format(celsius, use(SettingsContext).unit)}</p>
}
