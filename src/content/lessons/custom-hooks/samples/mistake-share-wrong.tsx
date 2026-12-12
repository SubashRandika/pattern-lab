import { useState } from 'react'

function useCart() {
  const [count, setCount] = useState(0)
  return { count, add: () => setCount(count + 1) }
}

const CartIcon = () => <p>In your cart: {useCart().count}</p>
const Product = () => <button onClick={useCart().add}>Add to cart</button>

export const Shop = () => <><CartIcon /><Product /></>
