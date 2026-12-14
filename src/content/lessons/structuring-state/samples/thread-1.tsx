import { useState } from 'react'
import { start, update, type Post } from './nested'

export function Thread() {
  const [posts, setPosts] = useState(start)

  const like = (id: string) => setPosts(update(posts, id, (post) => ({ ...post, likes: post.likes + 1 })))

  return <Replies posts={posts} like={like} />
}

function Replies({ posts, like }: { posts: Post[]; like: (id: string) => void }) {
  return (
    <ul>
      {posts.map((post) => (
        <li key={post.id}>
          {post.text}, likes: {post.likes} <button onClick={() => like(post.id)}>Like</button>
          {post.replies.length > 0 && <Replies posts={post.replies} like={like} />}
        </li>
      ))}
    </ul>
  )
}
