import { useState } from 'react'

export function Rename({ save }: { save: (title: string) => void }) {
  const [title, setTitle] = useState('')
  return (
    <form onSubmit={() => save(title)}>
      <label>Title <input value={title} onChange={(event) => setTitle(event.target.value)} /></label>
      <button>Save</button>
    </form>
  )
}
