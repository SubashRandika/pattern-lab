import { useReducer } from 'react'

type Tally = { count: number; last: string }
type Action = { type: 'added'; by: number } | { type: 'cleared' }

function tallyReducer(tally: Tally, action: Action): Tally {
  switch (action.type) {
    case 'added':
      return { count: tally.count + action.by, last: `+${action.by}` }
    case 'cleared':
      return { count: 0, last: 'cleared' }
  }
}

export function Tally() {
  const [tally, dispatch] = useReducer(tallyReducer, { count: 0, last: 'nothing yet' })
  return (
    <>
      <button onClick={() => dispatch({ type: 'added', by: 1 })}>Add one</button>
      <button onClick={() => dispatch({ type: 'cleared' })}>Clear</button>
      <p>{tally.count}, last: {tally.last}</p>
    </>
  )
}
