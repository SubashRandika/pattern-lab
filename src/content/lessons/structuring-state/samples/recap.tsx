import { useState } from 'react'

type Post = { likes: number; replyIds: string[] }
const start: Record<string, Post> = { a: { likes: 0, replyIds: ['b'] }, b: { likes: 0, replyIds: [] } }

export function Thread() {
  const [posts, setPosts] = useState(start)
  const [closed, setClosed] = useState(new Set<string>())
  const reply = posts.b

  return (
    <>
      {reply && <button onClick={() => setPosts({ ...posts, b: { ...reply, likes: reply.likes + 1 } })}>Like the reply: {reply.likes}</button>}
      <button onClick={() => setClosed(new Set(closed).add('a'))}>{closed.has('a') ? 'Closed' : 'Close the thread'}</button>
    </>
  )
}
