import { useState } from 'react'
import { later, start, update, type Post } from './nested'

type Change = (id: string) => void

export function Thread() {
  const [posts, setPosts] = useState(start)

  const like = (id: string) => setPosts(update(posts, id, (post) => ({ ...post, likes: post.likes + 1 })))
  const close = (id: string) => setPosts(update(posts, id, (post) => ({ ...post, closed: !post.closed })))

  return (
    <>
      <button onClick={() => setPosts(later)}>Load new posts</button>
      <Replies posts={posts} like={like} close={close} />
    </>
  )
}

function Replies({ posts, like, close }: { posts: Post[]; like: Change; close: Change }) {
  return (
    <ul>
      {posts.map((post) => (
        <li key={post.id}>
          {post.text}, likes: {post.likes} <button onClick={() => like(post.id)}>Like</button>
          {post.replies.length > 0 && <button onClick={() => close(post.id)}>{post.closed ? 'Show' : 'Hide'} replies</button>}
          {post.replies.length > 0 && !post.closed && <Replies posts={post.replies} like={like} close={close} />}
        </li>
      ))}
    </ul>
  )
}
