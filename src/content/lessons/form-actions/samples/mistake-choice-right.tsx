import { useState } from 'react'
import { lengths, levels, submitProposal, type Level } from './proposals'

export function LevelForm() {
  const [level, setLevel] = useState<Level>('Intermediate')

  async function send(data: FormData) {
    await submitProposal(data)
    setLevel('Intermediate')
  }

  return (
    <form action={send}>
      <label>
        Level
        <select name="level" defaultValue="Intermediate" onChange={(event) => setLevel(event.target.value as Level)}>
          {levels.map((option) => <option key={option}>{option}</option>)}
        </select>
      </label>
      <p>{lengths[level]}</p>
      <button>Submit the proposal</button>
    </form>
  )
}
