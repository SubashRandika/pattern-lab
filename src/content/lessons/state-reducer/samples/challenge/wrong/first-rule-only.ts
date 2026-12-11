import { useReducer, useState } from 'react'

export type QuantityState = { quantity: number }
export type QuantityAction = { type: 'add' | 'remove' | 'clear' }
export type QuantityReducer = (state: QuantityState, action: QuantityAction) => QuantityState

export function quantityReducer(state: QuantityState, action: QuantityAction): QuantityState {
  switch (action.type) {
    case 'add':
      return { quantity: state.quantity + 1 }
    case 'remove':
      return { quantity: Math.max(state.quantity - 1, 0) }
    case 'clear':
      return { quantity: 0 }
  }
}

export function useQuantity(reducer: QuantityReducer = quantityReducer) {
  const [first] = useState(() => reducer)
  const [state, dispatch] = useReducer(first, { quantity: 1 })
  return {
    ...state,
    add: () => dispatch({ type: 'add' }),
    remove: () => dispatch({ type: 'remove' }),
    clear: () => dispatch({ type: 'clear' }),
  }
}
