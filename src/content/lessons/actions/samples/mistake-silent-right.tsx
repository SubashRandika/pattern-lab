import { useActionState } from 'react'
import { renameChannel } from './channels'

export function RenameForm() {
  const [name, rename, isPending] = useActionState(async (current: string, form: FormData) => {
    const result = await renameChannel(String(form.get('name')))
    return result.ok ? result.name : current
  }, 'general')

  return (
    <form action={rename}>
      <h2>#{name}</h2>
      <label>New name <input name="name" /></label>
      <button>Rename</button>
      <p role="status">{isPending ? 'Saving…' : ''}</p>
    </form>
  )
}
