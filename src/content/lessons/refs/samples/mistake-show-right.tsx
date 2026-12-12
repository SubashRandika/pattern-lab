import { useState } from 'react'

export function Likes() {
  const [likes, setLikes] = useState(0)
  return <button onClick={() => setLikes((n) => n + 1)}>Likes: {likes}</button>
}
