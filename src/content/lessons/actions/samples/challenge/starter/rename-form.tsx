import { useState, type FormEvent } from 'react'

export type Renamed = { ok: true; name: string } | { ok: false; error: string }

export function createRenameForm(renameChannel: (name: string) => Promise<Renamed>) {
  return function RenameForm() {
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
      } catch {
        setError('Something went wrong.')
      } finally {
        setIsSaving(false)
      }
    }

    return (
      <form onSubmit={submit}>
        <h2>#{name}</h2>
        <label>New name <input name="name" value={typed} onChange={(e) => setTyped(e.target.value)} /></label>
        <button>Rename</button>
        {isSaving && <p>Saving…</p>}
        {error && <p role="alert">{error}</p>}
      </form>
    )
  }
}
