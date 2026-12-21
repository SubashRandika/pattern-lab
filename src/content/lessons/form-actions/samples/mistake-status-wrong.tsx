import { useFormStatus } from 'react-dom'

export function TitleForm({ send }: { send: (data: FormData) => Promise<void> }) {
  const { pending } = useFormStatus()
  return (
    <form action={send}>
      <label>Title <input name="title" /></label>
      <button>{pending ? 'Sending…' : 'Submit the proposal'}</button>
    </form>
  )
}
