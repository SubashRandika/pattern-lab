import { useState } from 'react'

export type QuantityState = { quantity: number }
export type QuantityAction = { type: 'add' | 'remove' | 'clear' }
export type QuantityReducer = (state: QuantityState, action: QuantityAction) => QuantityState

// The hook's normal behaviour belongs here.
export function quantityReducer(state: QuantityState, action: QuantityAction): QuantityState {
  return state
}

export function useQuantity(reducer: QuantityReducer = quantityReducer) {
  const [quantity, setQuantity] = useState(1)
  return {
    quantity,
    add: () => setQuantity(quantity + 1),
    remove: () => setQuantity(Math.max(quantity - 1, 0)),
    clear: () => setQuantity(0),
  }
}
