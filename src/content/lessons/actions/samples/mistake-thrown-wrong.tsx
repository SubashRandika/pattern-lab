import { useActionState } from 'react'
import { renameChannel } from './channels'

export function RenameForm() {
  const [name, rename] = useActionState(async (current: string, form: FormData) => {
    const result = await renameChannel(String(form.get('name')))
    if (!result.ok) throw new Error(result.error)
    return result.name
  }, 'general')

  return (
    <form action={rename}>
      <h2>#{name}</h2>
      <label>New name <input name="name" /></label>
      <button>Rename</button>
    </form>
  )
}
