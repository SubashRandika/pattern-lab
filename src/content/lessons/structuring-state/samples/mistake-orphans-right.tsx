import { useState } from 'react'
import { start } from './flat'
import { family } from './replies'

export function Thread() {
  const [posts, setPosts] = useState(start)

  const remove = (id: string) => {
    const gone = new Set(family(posts, id))
    const kept = Object.values(posts).filter((post) => !gone.has(post.id))
    const unlink = kept.map((post) => (post.replyIds.includes(id) ? { ...post, replyIds: post.replyIds.filter((r) => r !== id) } : post))
    setPosts(Object.fromEntries(unlink.map((post) => [post.id, post])))
  }

  return (
    <>
      <p>Replies: {Object.keys(posts).length - 1}</p>
      <button onClick={() => remove('p1')}>Delete the first reply</button>
    </>
  )
}
