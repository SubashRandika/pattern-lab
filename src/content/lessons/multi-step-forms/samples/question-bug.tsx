import { useState } from 'react'
import { stepsFor, titles, type Answers } from './rescue'

export function useSteps(answers: Answers) {
  const [step, setStep] = useState(0)
  const [returnTo, setReturnTo] = useState<number | null>(null)
  const steps = stepsFor(answers)
  return {
    title: titles[steps[step]!],
    next: () => { setStep(returnTo ?? step + 1); setReturnTo(null) },
    change: (target: number) => { setReturnTo(step); setStep(target) },
  }
}
