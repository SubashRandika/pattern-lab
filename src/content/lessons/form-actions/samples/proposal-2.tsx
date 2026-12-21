import { useState } from 'react'
import { useFormStatus } from 'react-dom'
import { levels, saveDraft, submitProposal, type Level } from './proposals'

export function ProposalForm() {
  const { pending } = useFormStatus()
  const [title, setTitle] = useState('')
  const [abstract, setAbstract] = useState('')
  const [level, setLevel] = useState<Level>('Intermediate')

  async function handle(data: FormData) {
    if (data.get('intent') === 'draft') await saveDraft(data)
    else await submitProposal(data)
  }

  return (
    <form action={handle}>
      <label>Title <input name="title" value={title} onChange={(event) => setTitle(event.target.value)} /></label>
      <label>Abstract <textarea name="abstract" value={abstract} onChange={(event) => setAbstract(event.target.value)} /></label>
      <fieldset>
        <legend>Level</legend>
        {levels.map((option) => (
          <label key={option}><input type="radio" name="level" value={option} checked={option === level} onChange={() => setLevel(option)} /> {option}</label>
        ))}
      </fieldset>
      <button name="intent" value="send">{pending ? 'Sending…' : 'Submit the proposal'}</button>
      <button name="intent" value="draft">Save draft</button>
      <button type="button" onClick={() => { setTitle(''); setAbstract(''); setLevel('Intermediate') }}>Start again</button>
    </form>
  )
}
