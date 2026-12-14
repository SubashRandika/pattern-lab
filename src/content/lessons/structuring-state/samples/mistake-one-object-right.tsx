import { useState } from 'react'
import { start, type Posts } from './flat'

export function Thread({ load }: { load: () => Promise<Posts> }) {
  const [posts, setPosts] = useState(start)
  const [draft, setDraft] = useState('')

  const refresh = async () => setPosts(await load())

  return (
    <>
      <button onClick={refresh}>Load new posts</button>
      <label>Your reply <input value={draft} onChange={(event) => setDraft(event.target.value)} /></label>
      <p>{Object.keys(posts).length} posts</p>
    </>
  )
}
