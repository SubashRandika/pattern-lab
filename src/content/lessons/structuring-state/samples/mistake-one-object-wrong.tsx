import { useState } from 'react'
import { start, type Posts } from './flat'

export function Thread({ load }: { load: () => Promise<Posts> }) {
  const [page, setPage] = useState({ posts: start, draft: '' })

  const refresh = async () => {
    const posts = await load()
    setPage({ ...page, posts })
  }

  return (
    <>
      <button onClick={refresh}>Load new posts</button>
      <label>Your reply <input value={page.draft} onChange={(event) => setPage({ ...page, draft: event.target.value })} /></label>
      <p>{Object.keys(page.posts).length} posts</p>
    </>
  )
}
