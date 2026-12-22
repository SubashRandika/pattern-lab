import { useState } from 'react'

export function TwoSteps() {
  const [step, setStep] = useState(1)
  return (
    <form key={step} onSubmit={(e) => { e.preventDefault(); setStep(step + 1) }}>
      <h2 tabIndex={-1} autoFocus={step > 1}>Step {step}</h2>
      <button>Next</button>
    </form>
  )
}
