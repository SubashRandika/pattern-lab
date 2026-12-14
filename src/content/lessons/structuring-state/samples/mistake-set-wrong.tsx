import { useState } from 'react'

export function Post() {
  const [closed, setClosed] = useState(new Set<string>())
  const [likes, setLikes] = useState(0)

  const close = (id: string) => {
    closed.add(id)
    setClosed(closed)
  }

  return (
    <>
      <button onClick={() => close('p1')}>{closed.has('p1') ? 'Closed' : 'Close'}</button>
      <button onClick={() => setLikes(likes + 1)}>Like: {likes}</button>
    </>
  )
}
