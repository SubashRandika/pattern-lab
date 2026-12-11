import { useReducer, useState } from 'react'

type StepState = { step: number }
type StepAction = { type: 'next' | 'back' }

function stepReducer({ step }: StepState, { type }: StepAction): StepState {
  return { step: type === 'next' ? step + 1 : Math.max(step - 1, 0) }
}

function useSteps(reducer = stepReducer) {
  const [{ step }, dispatch] = useReducer(reducer, { step: 0 })
  return { step, next: () => dispatch({ type: 'next' }), back: () => dispatch({ type: 'back' }) }
}

export function Checkout() {
  const [email, setEmail] = useState('')
  const { step, next, back } = useSteps((state, action) => {
    const missingEmail = state.step === 0 && action.type === 'next' && email === ''
    return missingEmail ? state : stepReducer(state, action)
  })
  if (step > 0) return <p>Payment <button onClick={back}>Back</button></p>
  return (
    <>
      <label>Email <input value={email} onChange={(event) => setEmail(event.target.value)} /></label>
      <button onClick={next}>Next</button>
    </>
  )
}
