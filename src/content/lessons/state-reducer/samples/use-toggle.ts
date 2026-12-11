import { useReducer } from 'react'

export type ToggleState = { on: boolean; clicks: number }
export type ToggleAction = { type: 'toggle' }

export function toggleReducer(state: ToggleState, action: ToggleAction): ToggleState {
  switch (action.type) {
    case 'toggle':
      return { on: !state.on, clicks: state.clicks + 1 }
  }
}

export function useToggle(reducer = toggleReducer) {
  const [state, dispatch] = useReducer(reducer, { on: false, clicks: 0 })
  return { ...state, toggle: () => dispatch({ type: 'toggle' }) }
}
