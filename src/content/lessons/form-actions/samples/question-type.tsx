type Action = (data: FormData) => Promise<void>

export function ProposalForm({ send, save }: { send: Action; save: Action }) {
  return (
    <form action={send}>
      <label>Title <input name="title" /></label>
      <button>Submit the proposal</button>
      <button type="button" formAction={save}>Save draft</button>
    </form>
  )
}
