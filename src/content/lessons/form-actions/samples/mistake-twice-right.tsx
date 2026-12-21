import { useFormStatus } from 'react-dom'

function SendButton() {
  const { pending } = useFormStatus()
  return (
    <button aria-disabled={pending} onClick={(event) => { if (pending) event.preventDefault() }}>
      {pending ? 'Sending…' : 'Submit the proposal'}
    </button>
  )
}

export function TitleForm({ send }: { send: (data: FormData) => Promise<void> }) {
  return (
    <form action={send}>
      <label>Title <input name="title" /></label>
      <SendButton />
    </form>
  )
}
