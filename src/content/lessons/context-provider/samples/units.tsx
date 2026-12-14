import { createContext, use, useState, type ReactNode } from 'react'
import type { Unit } from './weather'

/** What to show temperatures in. Without a provider, Celsius. */
export const UnitContext = createContext<Unit>('celsius')

/** Changes the unit. There is no sensible default, so it starts as null. */
const SetUnitContext = createContext<((unit: Unit) => void) | null>(null)

export function UnitProvider({ children }: { children: ReactNode }) {
  const [unit, setUnit] = useState<Unit>('celsius')
  return (
    <UnitContext value={unit}>
      <SetUnitContext value={setUnit}>{children}</SetUnitContext>
    </UnitContext>
  )
}

export function useSetUnit() {
  const setUnit = use(SetUnitContext)
  if (!setUnit) throw new Error('useSetUnit needs a <UnitProvider> above it.')
  return setUnit
}
