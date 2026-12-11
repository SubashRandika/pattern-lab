import { useReducer } from 'react'

type ToggleState = { on: boolean; clicks: number }

function toggleReducer(state: ToggleState): ToggleState {
  return { on: !state.on, clicks: state.clicks + 1 }
}

export function useToggle() {
  const [state, dispatch] = useReducer(toggleReducer, { on: false, clicks: 0 })
  return { ...state, toggle: () => dispatch() }
}
