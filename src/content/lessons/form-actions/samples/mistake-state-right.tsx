import { useState } from 'react'
import { submitProposal } from './proposals'

export function AbstractForm() {
  const [abstract, setAbstract] = useState('')
  const words = abstract.trim() ? abstract.trim().split(/\s+/).length : 0

  async function send(data: FormData) {
    await submitProposal(data)
    setAbstract('')
  }

  return (
    <form action={send}>
      <label>Title <input name="title" /></label>
      <label>Abstract <textarea name="abstract" value={abstract} onChange={(event) => setAbstract(event.target.value)} /></label>
      <p>{words} of 200 words</p>
      <button>Submit the proposal</button>
    </form>
  )
}
