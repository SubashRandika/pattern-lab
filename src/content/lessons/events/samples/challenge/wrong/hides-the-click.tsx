import { useState, type KeyboardEvent } from 'react'

type TagInputProps = { tags: string[]; onAdd: (tag: string) => void; onRemove: (tag: string) => void }

export function TagInput({ tags, onAdd, onRemove }: TagInputProps) {
  const [text, setText] = useState('')

  const press = (event: KeyboardEvent) => {
    if (event.key === 'Enter') {
      event.preventDefault()
      const tag = text.trim()
      if (tag === '') return
      onAdd(tag)
      setText('')
    }
    const last = tags.at(-1)
    if (event.key === 'Backspace' && text === '' && last !== undefined) onRemove(last)
  }

  return (
    <div>
      {tags.map((tag) => (
        <span key={tag}>
          {tag} <button type="button" aria-label={`Remove ${tag}`} onClick={(event) => { event.stopPropagation(); onRemove(tag) }}>×</button>
        </span>
      ))}
      <input aria-label="New tag" value={text} onChange={(event) => setText(event.target.value)} onKeyDown={press} />
    </div>
  )
}
