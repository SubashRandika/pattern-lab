import { useFormStatus } from 'react-dom'
import { levels, saveDraft, submitProposal } from './proposals'

export function ProposalForm() {
  const { pending } = useFormStatus()

  async function handle(data: FormData) {
    if (data.get('intent') === 'draft') await saveDraft(data)
    else await submitProposal(data)
  }

  return (
    <form action={handle}>
      <label>Title <input name="title" /></label>
      <label>Abstract <textarea name="abstract" /></label>
      <fieldset>
        <legend>Level</legend>
        {levels.map((option) => (
          <label key={option}><input type="radio" name="level" value={option} defaultChecked={option === 'Intermediate'} /> {option}</label>
        ))}
      </fieldset>
      <button name="intent" value="send">{pending ? 'Sending…' : 'Submit the proposal'}</button>
      <button name="intent" value="draft">Save draft</button>
    </form>
  )
}
