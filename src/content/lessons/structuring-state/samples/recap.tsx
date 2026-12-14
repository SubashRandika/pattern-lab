import { useState } from 'react'

type Post = { likes: number; replyIds: string[] }
const start: Record<string, Post> = { a: { likes: 0, replyIds: ['b'] }, b: { likes: 0, replyIds: [] } }

export function Thread() {
  const [posts, setPosts] = useState(start)
  const [closed, setClosed] = useState(new Set<string>())

  const like = (id: string) => {
    const post = posts[id]
    if (post) setPosts({ ...posts, [id]: { ...post, likes: post.likes + 1 } })
  }
  const close = (id: string) => setClosed(new Set(closed).add(id))

  return (
    <>
      <button onClick={() => like('b')}>Like the reply: {posts.b?.likes}</button>
      <button onClick={() => close('a')}>{closed.has('a') ? 'Closed' : 'Close the thread'}</button>
    </>
  )
}
