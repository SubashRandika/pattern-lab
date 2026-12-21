import { useFormStatus } from 'react-dom'

function SendButton() {
  const { pending } = useFormStatus()
  return (
    <button aria-disabled={pending} onClick={(event) => { if (pending) event.preventDefault() }}>
      {pending ? 'Sending…' : 'Submit the proposal'}
    </button>
  )
}

type Action = (data: FormData) => Promise<void>

export function ProposalForm({ send, save }: { send: Action; save: Action }) {
  return (
    <form action={send}>
      <label>Title <input name="title" /></label>
      <SendButton />
      <button formAction={save}>Save draft</button>
    </form>
  )
}
