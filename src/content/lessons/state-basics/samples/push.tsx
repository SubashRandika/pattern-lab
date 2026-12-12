import { useState } from 'react'

export function Snacks() {
  const [snacks, setSnacks] = useState(['Popcorn'])

  const add = () => {
    snacks.push('Water')
    setSnacks(snacks)
  }

  return <button onClick={add}>Snacks: {snacks.join(', ')}</button>
}
