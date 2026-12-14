import { useReducer } from 'react'

type Action = { type: 'added' }

function countReducer(count: number, action: Action): number {
  switch (action.type) {
    case 'added':
      return count + 1
  }
}

export function Counter() {
  const [count, dispatch] = useReducer(countReducer, 0)

  const addTwo = () => {
    dispatch({ type: 'added' })
    dispatch({ type: 'added' })
  }

  return <button onClick={addTwo}>Count: {count}</button>
}
