import { useState } from 'react'

const likes = { count: 0 }

export function Like() {
  const [, runAgain] = useState(0)
  const like = () => {
    likes.count++
    runAgain(Math.random())
  }
  return <button onClick={like}>Likes: {likes.count}</button>
}
