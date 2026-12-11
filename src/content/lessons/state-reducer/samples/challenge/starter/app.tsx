import { quantityReducer, useQuantity, type QuantityReducer } from './use-quantity'

const atMostThree: QuantityReducer = (state, action) => {
  const next = quantityReducer(state, action)
  return next.quantity > 3 ? state : next
}

export function App() {
  const { quantity, add, remove, clear } = useQuantity(atMostThree)
  return (
    <>
      <p>Quantity: {quantity}</p>
      <button onClick={add}>Add</button>
      <button onClick={remove}>Remove</button>
      <button onClick={clear}>Clear</button>
    </>
  )
}
