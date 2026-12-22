import { useState } from 'react'
import type { Answers } from './rescue'

// Every step stays on the page, hidden, so that its answers are kept.
export function AdoptionForm({ send }: { send: (answers: Answers) => void }) {
  const [step, setStep] = useState(0)
  const [home, setHome] = useState<Answers['home']>('')
  const [garden, setGarden] = useState(false)

  return (
    <form onSubmit={(e) => {
      e.preventDefault()
      const data = new FormData(e.currentTarget)
      send({ ...Object.fromEntries(data), home, garden } as unknown as Answers)
    }}>
      <div hidden={step !== 0}>
        <h2>About you</h2>
        <label>Your name <input name="name" required /></label>
        <label>Email <input name="email" type="email" required /></label>
        <button type="button" onClick={() => setStep(1)}>Next</button>
      </div>
      <div hidden={step !== 1}>
        <h2>Your home</h2>
        <label><input type="radio" name="home" onChange={() => setHome('flat')} /> A flat</label>
        <label><input type="radio" name="home" onChange={() => setHome('house')} /> A house</label>
        {home === 'house' && <label><input type="checkbox" onChange={(e) => setGarden(e.target.checked)} /> It has a garden</label>}
        {home === 'house' && garden && <label>Height of the fence in cm <input name="fence" type="number" required /></label>}
        <button type="button" onClick={() => setStep(0)}>Back</button>
        <button type="button" onClick={() => setStep(2)}>Next</button>
      </div>
      <div hidden={step !== 2}>
        <h2>Check and send</h2>
        <button type="button" onClick={() => setStep(1)}>Back</button>
        <button>Send</button>
      </div>
    </form>
  )
}
