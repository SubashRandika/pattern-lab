import { useReducer } from 'react'

export type ToggleState = { on: boolean; clicks: number }
export type ToggleAction = { type: 'toggle' } | { type: 'set'; on: boolean } | { type: 'reset' }
export type ToggleReducer = (state: ToggleState, action: ToggleAction) => ToggleState

const start: ToggleState = { on: false, clicks: 0 }

export const toggleReducer: ToggleReducer = (state, action) => {
  switch (action.type) {
    case 'toggle':
      return { on: !state.on, clicks: state.clicks + 1 }
    case 'set':
      return { ...state, on: action.on }
    case 'reset':
      return start
  }
}

export function useToggle(reducer: ToggleReducer = toggleReducer) {
  const [state, dispatch] = useReducer(reducer, start)
  return {
    ...state,
    toggle: () => dispatch({ type: 'toggle' }),
    set: (on: boolean) => dispatch({ type: 'set', on }),
    reset: () => dispatch({ type: 'reset' }),
  }
}
