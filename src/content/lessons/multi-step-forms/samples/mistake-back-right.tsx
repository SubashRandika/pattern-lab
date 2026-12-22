import { useState } from 'react'

export function TwoSteps() {
  const [step, setStep] = useState(1)
  return (
    <form key={step} onSubmit={(e) => { e.preventDefault(); setStep(step + 1) }}>
      {step > 1 && <button type="button" onClick={() => setStep(step - 1)}>Back</button>}
      <h2>Step {step}</h2>
      <p><button>Next</button></p>
    </form>
  )
}
