import { useState } from 'react'
import { HomeFields, PetFields, YouFields } from './fields'
import { empty, stepsFor, titles, type Answers } from './rescue'

// One step on the page at a time, the answers above it, and the step as a number.
export function AdoptionForm({ send }: { send: (answers: Answers) => void }) {
  const [answers, setAnswers] = useState(empty)
  const [step, setStep] = useState(0)
  const [returnTo, setReturnTo] = useState<number | null>(null)
  const set = (change: Partial<Answers>) => setAnswers((old) => ({ ...old, ...change }))
  const steps = stepsFor(answers)
  const current = steps[step]
  const next = () => { setStep(returnTo ?? step + 1); setReturnTo(null) }

  if (!current) return null
  return (
    <form onSubmit={(e) => { e.preventDefault(); if (current === 'check') send(answers); else next() }}>
      <h2>{titles[current]}</h2>
      {current === 'you' && <YouFields answers={answers} set={set} />}
      {current === 'home' && <HomeFields answers={answers} set={set} />}
      {current === 'pets' && <PetFields answers={answers} set={set} />}
      {current === 'check' && <button type="button" onClick={() => { setReturnTo(step); setStep(1) }}>Change your home</button>}
      <button>{current === 'check' ? 'Send' : 'Next'}</button>
      {step > 0 && <button type="button" onClick={() => setStep(step - 1)}>Back</button>}
    </form>
  )
}
