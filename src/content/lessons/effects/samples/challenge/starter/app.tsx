import { useState } from 'react'
import { LiveScore } from './live-score'

let open = 0

/** Stands in for a real connection, and scores a goal every two seconds. */
function connect(match: string, onGoal: () => void) {
  open++
  console.log(`Connected to ${match}. Open connections: ${open}`)
  const timer = setInterval(onGoal, 2000)
  return () => {
    open--
    console.log(`Left ${match}. Open connections: ${open}`)
    clearInterval(timer)
  }
}

export function App() {
  const [match, setMatch] = useState('Final')
  return (
    <>
      <button onClick={() => setMatch(match === 'Final' ? 'Semi-final' : 'Final')}>Other match</button>
      <LiveScore match={match} connect={connect} />
    </>
  )
}
