import { useActionState } from 'react'

export type Renamed = { ok: true; name: string } | { ok: false; error: string }
type Rename = { name: string; error: string | null; typed: string }

export function createRenameForm(renameChannel: (name: string) => Promise<Renamed>) {
  async function renameAction(previous: Rename, form: FormData): Promise<Rename> {
    const typed = String(form.get('name'))
    let result: Renamed
    try {
      result = await renameChannel(typed)
    } catch {
      return { ...previous, error: 'Something went wrong.', typed }
    }
    if (!result.ok) return { ...previous, error: result.error, typed }
    return { name: result.name, error: null, typed: '' }
  }

  return function RenameForm() {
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
}
