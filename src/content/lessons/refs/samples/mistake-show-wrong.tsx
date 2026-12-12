import { useRef } from 'react'

export function Likes() {
  const likes = useRef(0)
  return <button onClick={() => { likes.current++ }}>Likes: {likes.current}</button>
}
