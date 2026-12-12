import { useReducer } from 'react'

type State = { on: boolean; clicks: number }
type Action = { type: 'toggle' }

function toggleReducer(state: State, action: Action): State {
  switch (action.type) {
    case 'toggle': return { on: !state.on, clicks: state.clicks + 1 }
  }
}

function useToggle(reducer = toggleReducer) {
  const [state, dispatch] = useReducer(reducer, { on: false, clicks: 0 })
  return { ...state, toggle: () => dispatch({ type: 'toggle' }) }
}

function limitReducer(state: State, action: Action): State {
  return state.clicks < 2 ? toggleReducer(state, action) : state
}

export function Switch() {
  const { on, toggle } = useToggle(limitReducer)
  return <button onClick={toggle} aria-pressed={on}>Power</button>
}
