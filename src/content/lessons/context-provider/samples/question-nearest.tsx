import { Temperature } from './temperature'
import { UnitContext } from './units'

export function Page() {
  return (
    <>
      <Temperature celsius={20} />
      <UnitContext value="fahrenheit">
        <Temperature celsius={20} />
        <UnitContext value="celsius">
          <Temperature celsius={20} />
        </UnitContext>
      </UnitContext>
    </>
  )
}
