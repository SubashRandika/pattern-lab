import { use } from 'react'
import { Temperature } from './temperature'
import { UnitContext } from './units'

export function Report() {
  return (
    <UnitContext value="fahrenheit">
      <ReportHeading />
      <Temperature celsius={18} />
    </UnitContext>
  )
}

function ReportHeading() {
  const unit = use(UnitContext)
  return <h2>Report in {unit === 'celsius' ? '°C' : '°F'}</h2>
}
