import { useState } from 'react'

function useCart() {
  const [count, setCount] = useState(0)
  return { count, add: () => setCount(count + 1) }
}

const CartIcon = ({ count }: { count: number }) => <p>In your cart: {count}</p>
const Product = ({ add }: { add: () => void }) => <button onClick={add}>Add to cart</button>

export function Shop() {
  const { count, add } = useCart()
  return <><CartIcon count={count} /><Product add={add} /></>
}
