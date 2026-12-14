import { use } from 'react'
import { UnitContext, useSetUnit } from './units'

export function UnitSwitch() {
  const unit = use(UnitContext)
  const setUnit = useSetUnit()
  return (
    <>
      <button className={unit === 'celsius' ? 'chosen' : ''} onClick={() => setUnit('celsius')}>°C</button>
      <button className={unit === 'fahrenheit' ? 'chosen' : ''} onClick={() => setUnit('fahrenheit')}>°F</button>
    </>
  )
}
