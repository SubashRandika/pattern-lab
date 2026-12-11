import { toggleReducer, useToggle, type ToggleAction, type ToggleState } from './use-toggle'

function limitReducer(state: ToggleState, action: ToggleAction): ToggleState {
  const proposed = toggleReducer(state, action)
  const limitReached = state.clicks >= 2
  return limitReached ? { ...proposed, on: state.on } : proposed
}

export function Switch() {
  const { on, toggle } = useToggle(limitReducer)
  return <button onClick={toggle} aria-pressed={on}>Power</button>
}
