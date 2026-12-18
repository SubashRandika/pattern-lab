import { useActionState } from 'react'
import { renameChannel } from './channels'

export function RenameForm() {
  const [state, rename] = useActionState(async (previous: { name: string; error: string | null }, form: FormData) => {
    const result = await renameChannel(String(form.get('name')))
    if (!result.ok) return { ...previous, error: result.error }
    return { name: result.name, error: null }
  }, { name: 'general', error: null })

  return (
    <form action={rename}>
      <h2>#{state.name}</h2>
      <label>New name <input name="name" /></label>
      <button>Rename</button>
      {state.error && <p role="alert">{state.error}</p>}
    </form>
  )
}
