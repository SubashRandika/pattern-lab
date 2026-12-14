import { useReducer } from 'react'

type Action = { type: 'added' } | { type: 'cleared' }

function countReducer(count: number, action: Action): number {
  switch (action.type) {
    case 'added':
      return count + 1
    case 'cleared':
      return 0
  }
}

export function Tally() {
  const [count, dispatch] = useReducer(countReducer, 0)
  return (
    <>
      <button onClick={() => dispatch({ type: 'added' })}>Add one: {count}</button>
      <button onClick={() => dispatch({ type: 'cleared' })}>Clear</button>
    </>
  )
}
