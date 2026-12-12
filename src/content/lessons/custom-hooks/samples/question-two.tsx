import { useState } from 'react'

function useCount() {
  const [count, setCount] = useState(0)
  return { count, add: () => setCount(count + 1) }
}

export function Votes() {
  const yes = useCount()
  const no = useCount()
  return (
    <>
      <button onClick={yes.add}>Yes {yes.count}</button>
      <button onClick={no.add}>No {no.count}</button>
    </>
  )
}
