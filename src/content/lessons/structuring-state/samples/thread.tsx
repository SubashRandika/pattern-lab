import { useState } from 'react'
import { later, liked, start, type Posts } from './flat'

export function Thread() {
  const [posts, setPosts] = useState(start)
  const [closed, setClosed] = useState(new Set<string>())

  const like = (id: string) => setPosts(liked(posts, id))
  const toggle = (id: string) => {
    const next = new Set(closed)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    setClosed(next)
  }

  return (
    <>
      <button onClick={() => setPosts(later)}>Load new posts</button>
      <ul><Post id="root" posts={posts} closed={closed} like={like} toggle={toggle} /></ul>
    </>
  )
}

type Props = { id: string; posts: Posts; closed: Set<string>; like: (id: string) => void; toggle: (id: string) => void }

function Post({ id, posts, closed, like, toggle }: Props) {
  const post = posts[id]
  if (!post) return null
  const open = !closed.has(id)
  const replies = `${post.replyIds.length} ${post.replyIds.length === 1 ? 'reply' : 'replies'}`
  return (
    <li>
      {post.text}, likes: {post.likes} <button aria-label={`Like “${post.text}”`} onClick={() => like(id)}>Like</button>
      {post.replyIds.length > 0 && (
        <>
          <button aria-expanded={open} aria-label={`${open ? 'Hide' : 'Show'} ${replies} to “${post.text}”`} onClick={() => toggle(id)}>{open ? 'Hide' : 'Show'} {replies}</button>
          {open && <ul>{post.replyIds.map((replyId) => <Post key={replyId} id={replyId} posts={posts} closed={closed} like={like} toggle={toggle} />)}</ul>}
        </>
      )}
    </li>
  )
}
