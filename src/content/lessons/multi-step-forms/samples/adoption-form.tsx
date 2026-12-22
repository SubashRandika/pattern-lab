import { useState } from 'react'
import { CheckAnswers, HomeFields, PetFields, YouFields } from './fields'
import { empty, stepsFor, titles, whatApplies, type Answers, type Application, type StepId } from './rescue'
import { StepForm } from './step-form'

export function AdoptionForm({ send }: { send: (application: Application) => Promise<void> }) {
  const [answers, setAnswers] = useState(empty)
  const [current, setCurrent] = useState<StepId>('you')
  const [seen, setSeen] = useState<StepId[]>(['you'])
  const [returning, setReturning] = useState(false)
  const [sent, setSent] = useState(false)

  const steps = stepsFor(answers)
  const at = steps.indexOf(current)
  const set = (change: Partial<Answers>) => setAnswers((old) => ({ ...old, ...change }))
  const go = (step: StepId) => {
    setCurrent(step)
    setSeen((old) => [...new Set([...old, step])])
  }
  /** After a change from the check, go back to it, unless a step that is new comes first. */
  const next = () => {
    const ahead = steps.slice(at + 1)
    go(returning ? ahead.find((step) => !seen.includes(step)) ?? 'check' : ahead[0]!)
  }

  if (sent) return <p role="status">Thank you. The rescue will call you this week.</p>
  const part = { answers, set }
  return (
    <StepForm key={current} title={titles[current]} focus={seen.length > 1} onBack={at > 0 ? () => go(steps[at - 1]!) : undefined}
      next={current === 'check' ? 'Send' : 'Next'}
      onNext={current === 'check' ? () => void send(whatApplies(answers)).then(() => setSent(true)) : next}>
      {current === 'you' && <YouFields {...part} />}
      {current === 'home' && <HomeFields {...part} />}
      {current === 'pets' && <PetFields {...part} />}
      {current === 'check' && <CheckAnswers answers={answers} change={(step) => { setReturning(true); go(step) }} />}
    </StepForm>
  )
}
