import { createContext, use, useState, type ReactNode } from 'react'

type Unit = 'celsius' | 'fahrenheit'
const UnitContext = createContext<Unit>('celsius')

function UnitProvider({ children }: { children: ReactNode }) {
  const [unit, setUnit] = useState<Unit>('celsius')
  return (
    <UnitContext value={unit}>
      <button onClick={() => setUnit('fahrenheit')}>Show in °F</button>
      {children}
    </UnitContext>
  )
}

function Temperature({ celsius }: { celsius: number }) {
  const unit = use(UnitContext)
  return <p>{unit === 'celsius' ? `${celsius} °C` : `${Math.round((celsius * 9) / 5 + 32)} °F`}</p>
}

export function App() {
  return <UnitProvider><Temperature celsius={18} /></UnitProvider>
}
