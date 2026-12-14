import { use } from 'react'
import { Temperature } from './temperature'
import { UnitContext } from './units'

export function Report() {
  const unit = use(UnitContext)
  return (
    <UnitContext value="fahrenheit">
      <h2>Report in {unit === 'celsius' ? '°C' : '°F'}</h2>
      <Temperature celsius={18} />
    </UnitContext>
  )
}
