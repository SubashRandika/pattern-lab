import { useState } from 'react'
import { requestFormReset, useFormStatus } from 'react-dom'

export type Level = 'Beginner' | 'Intermediate' | 'Advanced'
export type Proposal = { title: string; abstract: string; level: Level }
/** Sends the fields of the form to the server, which answers with what it stored. */
export type ToServer = (data: FormData) => Promise<Proposal>

const levels: Level[] = ['Beginner', 'Intermediate', 'Advanced']
const lengths: Record<Level, string> = {
  Beginner: 'Beginner talks last 20 minutes.',
  Intermediate: 'Intermediate talks last 30 minutes.',
  Advanced: 'Advanced talks last 45 minutes.',
}

export function ProposalForm({ submitProposal, saveDraft }: { submitProposal: ToServer; saveDraft: ToServer }) {
  const [level, setLevel] = useState<Level>('Intermediate')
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
          <label key={option}><input type="radio" name="level" value={option} checked={option === level} onChange={() => setLevel(option)} /> {option}</label>
        ))}
      </fieldset>
      <p>{lengths[level]}</p>
      <button name="intent" value="send">{pending ? 'Sending…' : 'Submit the proposal'}</button>
      <button name="intent" value="draft">{pending ? 'Saving…' : 'Save draft'}</button>
      <button type="button" onClick={(event) => requestFormReset(event.currentTarget.form!)}>Start again</button>
    </form>
  )
}
