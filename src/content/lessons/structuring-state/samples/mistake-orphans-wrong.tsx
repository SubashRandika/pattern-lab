import { useState } from 'react'
import { start } from './flat'

export function Thread() {
  const [posts, setPosts] = useState(start)

  const remove = (id: string) => {
    const kept = Object.values(posts).filter((post) => post.id !== id)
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
