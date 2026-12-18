import { startTransition, useActionState, type FormEvent } from 'react'
import { renameChannel } from './channels'

export function RenameForm() {
  const [name, rename, isPending] = useActionState(async (current: string, typed: string) => {
    const result = await renameChannel(typed)
    return result.ok ? result.name : current
  }, 'general')

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const typed = String(new FormData(event.currentTarget).get('name'))
    startTransition(() => rename(typed))
  }

  return (
    <form onSubmit={submit}>
      <h2>#{name}</h2>
      <label>New name <input name="name" /></label>
      <button>Rename</button>
      {isPending && <p>Saving…</p>}
    </form>
  )
}
