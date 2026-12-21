import { startTransition, useState, type MouseEvent } from 'react'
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

function SendButton() {
  const { pending, data } = useFormStatus()
  const sending = pending && data?.get('button') === 'send'
  return (
    <button name="button" value="send" aria-disabled={pending} onClick={(event) => { if (pending) event.preventDefault() }}>
      {sending ? 'Sending…' : 'Submit the proposal'}
    </button>
  )
}

function DraftButton({ save }: { save: (data: FormData) => Promise<void> }) {
  const { pending, data } = useFormStatus()
  const saving = pending && data?.get('button') !== 'send'
  return (
    <button formAction={save} aria-disabled={pending} onClick={(event) => { if (pending) event.preventDefault() }}>
      {saving ? 'Saving…' : 'Save draft'}
    </button>
  )
}

export function ProposalForm({ submitProposal, saveDraft }: { submitProposal: ToServer; saveDraft: ToServer }) {
  const [level, setLevel] = useState<Level>('Intermediate')
  const [draft, setDraft] = useState<Proposal | null>(null)

  async function send(data: FormData) {
    await submitProposal(data)
    setDraft(null)
  }

  async function save(data: FormData) {
    setDraft(await saveDraft(data))
  }

  function startAgain(event: MouseEvent<HTMLButtonElement>) {
    const form = event.currentTarget.form!
    startTransition(() => {
      setDraft(null)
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
    </form>
  )
}
