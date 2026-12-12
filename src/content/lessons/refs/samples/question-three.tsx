import { useRef, useState } from 'react'

export function Votes() {
  const votes = useRef(0)
  const [, setRound] = useState(1)
  return (
    <>
      <button onClick={() => { votes.current = votes.current + 1 }}>Vote</button>
      <button onClick={() => { console.log(votes.current); setRound((round) => round + 1) }}>Next round</button>
    </>
  )
}
