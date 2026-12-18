import { useActionState } from 'react'
import { renameChannel, setTopic } from './channels'

function RenameForm() {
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

function TopicForm() {
  const [topic, save, isPending] = useActionState((_: string, form: FormData) => setTopic(String(form.get('topic'))), 'Anything goes')
  return (
    <form action={save}>
      <p>Topic: {topic}</p>
      <label>Topic <input name="topic" /></label>
      <button>Set topic</button>
      <p role="status">{isPending ? 'Saving…' : ''}</p>
    </form>
  )
}

export function ChannelSettings() {
  return (
    <section aria-label="Channel settings">
      <RenameForm />
      <TopicForm />
    </section>
  )
}
