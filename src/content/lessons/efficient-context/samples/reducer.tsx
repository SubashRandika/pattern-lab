import { createContext, use, useReducer, type Dispatch, type ReactNode } from 'react'

export type BasketAction = { type: 'add'; name: string } | { type: 'remove'; name: string } | { type: 'clear' }

function basketReducer(basket: string[], action: BasketAction): string[] {
  switch (action.type) {
    case 'add': return [...basket, action.name]
    case 'remove': return basket.filter((name) => name !== action.name)
    case 'clear': return []
  }
}

const BasketContext = createContext<string[]>([])
const DispatchContext = createContext<Dispatch<BasketAction> | null>(null)

export function BasketProvider({ children }: { children: ReactNode }) {
  const [basket, dispatch] = useReducer(basketReducer, [])
  return (
    <DispatchContext value={dispatch}>
      <BasketContext value={basket}>{children}</BasketContext>
    </DispatchContext>
  )
}

export const useBasket = () => use(BasketContext)

export function useBasketDispatch() {
  const dispatch = use(DispatchContext)
  if (!dispatch) throw new Error('useBasketDispatch must be used inside BasketProvider.')
  return dispatch
}
