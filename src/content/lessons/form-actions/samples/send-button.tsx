import { useFormStatus } from 'react-dom'

/** A part inside the form. `useFormStatus` tells it about the form around it. */
export function SendButton() {
  const { pending } = useFormStatus()
  return (
    <button aria-disabled={pending} onClick={(event) => { if (pending) event.preventDefault() }}>
      {pending ? 'Sending…' : 'Submit the proposal'}
    </button>
  )
}
