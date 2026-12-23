'use client'

import { createContext, use, useState, type ReactNode } from 'react'

const FeetContext = createContext(false)

export function UnitsProvider({ children }: { children: ReactNode }) {
  const [feet, setFeet] = useState(false)

  return (
    <FeetContext value={feet}>
      <button onClick={() => setFeet(!feet)}>{feet ? 'Show metres' : 'Show feet'}</button>
      {children}
    </FeetContext>
  )
}

export function Height({ metres }: { metres: number }) {
  const feet = use(FeetContext)
  return <span>{feet ? `${Math.round(metres * 3.281)} ft` : `${metres} m`}</span>
}
