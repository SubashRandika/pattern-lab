import { useFormStatus } from 'react-dom'

/** While the form is busy, a click is ignored. The button keeps the focus, and says why. */
const ignoreWhile = (pending: boolean) => (event: { preventDefault: () => void }) => {
  if (pending) event.preventDefault()
}

/** The form’s own button. Its `name` and `value` go with the data, so it can tell that it was the one pressed. */
export function SendButton() {
  const { pending, data } = useFormStatus()
  const sending = pending && data?.get('button') === 'send'
  return (
    <button name="button" value="send" aria-disabled={pending} onClick={ignoreWhile(pending)}>
      {sending ? 'Sending…' : 'Submit the proposal'}
    </button>
  )
}

/** A button with an action of its own. React keeps the name of such a button for itself, so the data never has one. */
export function DraftButton({ save }: { save: (data: FormData) => Promise<void> }) {
  const { pending, data } = useFormStatus()
  const saving = pending && data?.get('button') !== 'send'
  return (
    <button formAction={save} aria-disabled={pending} onClick={ignoreWhile(pending)}>
      {saving ? 'Saving…' : 'Save draft'}
    </button>
  )
}
