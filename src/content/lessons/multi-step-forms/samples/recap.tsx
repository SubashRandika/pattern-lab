import { useState } from 'react'
import { HomeFields, PetFields, YouFields } from './fields'
import { empty, inbox, stepsFor, titles, whatApplies, type Answers, type StepId } from './rescue'
import { StepForm } from './step-form'

export function Adoption() {
  const [answers, setAnswers] = useState(empty)
  const [current, setCurrent] = useState<StepId>('you')
  const [moved, setMoved] = useState(false)
  const steps = stepsFor(answers)
  const at = steps.indexOf(current)
  const go = (step: StepId) => { setCurrent(step); setMoved(true) }
  const part = { answers, set: (change: Partial<Answers>) => setAnswers({ ...answers, ...change }) }
  const send = () => void inbox.send(whatApplies(answers))
  return (
    <StepForm key={current} title={titles[current]} focus={moved} next={current === 'check' ? 'Send' : 'Next'}
      onBack={at > 0 ? () => go(steps[at - 1]!) : undefined}
      onNext={current === 'check' ? send : () => go(steps[at + 1]!)}>
      {current === 'you' && <YouFields {...part} />}
      {current === 'home' && <HomeFields {...part} />}
      {current === 'pets' && <PetFields {...part} />}
    </StepForm>
  )
}
