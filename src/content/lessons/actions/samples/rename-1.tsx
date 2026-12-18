import { useState, type FormEvent } from 'react'
import { renameChannel } from './channels'

export function RenameForm() {
  const [name, setName] = useState('general')
  const [typed, setTyped] = useState('')
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function submit(event: FormEvent) {
    event.preventDefault()
    setIsSaving(true)
    setError(null)
    try {
      const result = await renameChannel(typed)
      if (result.ok) setName(result.name)
      else setError(result.error)
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <form onSubmit={submit}>
      <h2>#{name}</h2>
      <label>New name <input value={typed} onChange={(e) => setTyped(e.target.value)} /></label>
      <button>Rename</button>
      {isSaving && <p>Saving…</p>}
      {error && <p role="alert">{error}</p>}
    </form>
  )
}
