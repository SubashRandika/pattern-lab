import { useActionState } from 'react'
import { renameChannel } from './channels'

type Rename = { name: string; error: string | null; typed: string }

async function renameAction(previous: Rename, form: FormData): Promise<Rename> {
  const typed = String(form.get('name')).trim()
  const result = await renameChannel(typed)
  if (!result.ok) return { ...previous, error: result.error, typed }
  return { name: result.name, error: null, typed: '' }
}

export function RenameForm() {
  const [state, rename, isPending] = useActionState(renameAction, { name: 'general', error: null, typed: '' })

  return (
    <form action={rename}>
      <h2>#{state.name}</h2>
      <label>New name <input name="name" defaultValue={state.typed} /></label>
      <button>Rename</button>
      <p role="status">{isPending ? 'Saving…' : ''}</p>
      {state.error && <p role="alert">{state.error}</p>}
    </form>
  )
}
