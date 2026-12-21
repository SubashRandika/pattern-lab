import { startTransition, useState, type MouseEvent } from 'react'
import { requestFormReset } from 'react-dom'
import { lengths, levels, saveDraft, submitProposal, type Level, type Proposal } from './proposals'
import { DraftButton, SendButton } from './buttons'

export function ProposalForm() {
  const [level, setLevel] = useState<Level>('Intermediate')
  const [draft, setDraft] = useState<Proposal | null>(null)
  const [sent, setSent] = useState<string | null>(null)

  async function send(data: FormData) {
    const proposal = await submitProposal(data)
    setDraft(null)
    setSent(proposal.title)
  }

  async function save(data: FormData) {
    setDraft(await saveDraft(data))
    setSent(null)
  }

  function startAgain(event: MouseEvent<HTMLButtonElement>) {
    const form = event.currentTarget.form!
    startTransition(() => {
      setDraft(null)
      setSent(null)
      requestFormReset(form)
    })
  }

  return (
    <form action={send}>
      <label>Title <input name="title" defaultValue={draft?.title} /></label>
      <label>Abstract <textarea name="abstract" defaultValue={draft?.abstract} /></label>
      <fieldset>
        <legend>Level</legend>
        {levels.map((option) => (
          <label key={option}><input type="radio" name="level" value={option} defaultChecked={option === level} onChange={() => setLevel(option)} /> {option}</label>
        ))}
      </fieldset>
      <p>{lengths[level]}</p>
      <SendButton />
      <DraftButton save={save} />
      <button type="button" onClick={startAgain}>Start again</button>
      <p role="status">{sent ? `“${sent}” is in. You will hear from us in March.` : draft ? 'Your draft is saved.' : ''}</p>
    </form>
  )
}
