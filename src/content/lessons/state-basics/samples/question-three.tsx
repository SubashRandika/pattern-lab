import { useState } from 'react'

export function Score() {
  const [score, setScore] = useState(0)

  const win = () => {
    setScore(score + 5)
    setScore((latest) => latest + 1)
  }

  return <button onClick={win}>Score: {score}</button>
}
