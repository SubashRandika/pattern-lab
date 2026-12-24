import { createContext, use, type ReactNode } from 'react'

const Car = createContext('automatic')
const Price = createContext(0)

function PriceProvider({ children }: { children: ReactNode }) {
  const car = use(Car)
  return <Price value={car === 'manual' ? 48 : 55}>{children}</Price>
}

function Lesson() {
  return <p>{use(Car)}: €{use(Price)}</p>
}

export function Page() {
  return (
    <PriceProvider>
      <Car value="manual">
        <Lesson />
      </Car>
    </PriceProvider>
  )
}
