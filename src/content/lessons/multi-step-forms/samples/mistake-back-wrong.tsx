import { useState } from 'react'

export function TwoSteps() {
  const [step, setStep] = useState(1)
  return (
    <form onSubmit={(e) => { e.preventDefault(); setStep(step + 1) }}>
      <h2>Step {step}</h2>
      <p>
        {step > 1 && <button type="button" onClick={() => setStep(step - 1)}>Back</button>}
        <button>Next</button>
      </p>
    </form>
  )
}
