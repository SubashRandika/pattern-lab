import { use } from 'react'
import { UnitContext, useSetUnit } from './units'

export function UnitSwitch() {
  const unit = use(UnitContext)
  const setUnit = useSetUnit()
  return (
    <div role="group" aria-label="Temperature unit">
      <button aria-pressed={unit === 'celsius'} onClick={() => setUnit('celsius')}>°C</button>
      <button aria-pressed={unit === 'fahrenheit'} onClick={() => setUnit('fahrenheit')}>°F</button>
    </div>
  )
}
