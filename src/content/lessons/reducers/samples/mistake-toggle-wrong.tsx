import { useReducer } from 'react'

type Action = { type: 'toggled' }

function repeatReducer(repeat: boolean, action: Action): boolean {
  switch (action.type) {
    case 'toggled':
      return !repeat
  }
}

export function RepeatButton() {
  const [repeat, dispatch] = useReducer(repeatReducer, false)
  return <button aria-pressed={repeat} onClick={() => dispatch({ type: 'toggled' })}>Repeat</button>
}
