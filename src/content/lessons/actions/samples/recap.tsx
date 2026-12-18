import { useActionState } from 'react'
import { renameChannel } from './channels'

type Rename = { name: string; error: string | null; typed: string }

export function RenameForm() {
  const [state, rename, isPending] = useActionState(async (previous: Rename, form: FormData): Promise<Rename> => {
    const typed = String(form.get('name'))
    const result = await renameChannel(typed)
    return result.ok ? { name: result.name, error: null, typed: '' } : { ...previous, error: result.error, typed }
  }, { name: 'general', error: null, typed: '' })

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
