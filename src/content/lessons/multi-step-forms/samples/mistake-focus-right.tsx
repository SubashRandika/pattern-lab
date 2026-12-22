import { useEffect, useRef, useState } from 'react'

export function TwoSteps() {
  const [step, setStep] = useState(1)
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    if (step > 1) heading.current?.focus()
  }, [step])
  return (
    <form key={step} onSubmit={(e) => { e.preventDefault(); setStep(step + 1) }}>
      <h2 tabIndex={-1} ref={heading}>Step {step}</h2>
      <button>Next</button>
    </form>
  )
}
