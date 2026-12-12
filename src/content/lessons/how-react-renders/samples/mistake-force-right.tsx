import { useState } from 'react'

export function Like() {
  const [count, setCount] = useState(0)
  return <button onClick={() => setCount((latest) => latest + 1)}>Likes: {count}</button>
}
