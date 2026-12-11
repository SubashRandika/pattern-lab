import { useReducer } from 'react'
import { toggleReducer, type ToggleAction, type ToggleState } from './typed-toggle'

type Proposal = { action: ToggleAction; changes: ToggleState }
type StateReducer = (state: ToggleState, proposal: Proposal) => ToggleState

const accept: StateReducer = (state, { changes }) => changes

export function useToggle(stateReducer: StateReducer = accept) {
  const [state, dispatch] = useReducer(
    (state: ToggleState, action: ToggleAction) => stateReducer(state, { action, changes: toggleReducer(state, action) }),
    { on: false, clicks: 0 },
  )
  return { ...state, toggle: () => dispatch({ type: 'toggle' }), reset: () => dispatch({ type: 'reset' }) }
}

export function TrialSwitch() {
  const { on, toggle, reset } = useToggle((state, { action, changes }) => {
    const limitReached = action.type === 'toggle' && state.clicks >= 2
    return limitReached ? { ...changes, on: state.on } : changes
  })
  return (
    <>
      <button onClick={toggle} aria-pressed={on}>Power</button>
      <button onClick={reset}>Reset</button>
    </>
  )
}
