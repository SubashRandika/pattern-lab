import { useState } from 'react'
import { TagInput } from './tag-input'

export function App() {
  const [tags, setTags] = useState(['sea', 'evening'])
  const [sent, setSent] = useState(0)
  return (
    <form onSubmit={(event) => { event.preventDefault(); setSent(sent + 1) }}>
      <TagInput tags={tags} onAdd={(tag) => setTags([...tags, tag])} onRemove={(tag) => setTags(tags.filter((t) => t !== tag))} />
      <button>Save the photo</button>
      <p>Saved {sent} times</p>
    </form>
  )
}
