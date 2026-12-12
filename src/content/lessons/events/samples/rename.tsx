import { useState } from 'react'

type RenameProps = { save: (title: string) => void; close: () => void }

export function Rename({ save, close }: RenameProps) {
  const [title, setTitle] = useState('')
  return (
    <div
      className="overlay"
      onClick={(event) => { if (event.target === event.currentTarget) close() }}
      onKeyDown={(event) => { if (event.key === 'Escape') close() }}
    >
      <form role="dialog" aria-label="Rename" onSubmit={(event) => { event.preventDefault(); save(title) }}>
        <label>Title <input value={title} onChange={(event) => setTitle(event.target.value)} /></label>
        <button>Save</button>
        <button type="button" onClick={close}>Cancel</button>
      </form>
    </div>
  )
}
