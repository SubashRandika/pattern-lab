import { memo, useCallback, useState } from 'react'

export type Card = { id: number; title: string }
export type Lane = 'todo' | 'doing' | 'done'
export type Board = Record<Lane, Card[]>

const lanes: Lane[] = ['todo', 'doing', 'done']
const names: Record<Lane, string> = { todo: 'To do', doing: 'Doing', done: 'Done' }

type ColumnProps = { lane: Lane; cards: Card[]; onMove: (card: Card, from: Lane) => void }

const Column = memo(function Column({ lane, cards, onMove }: ColumnProps) {
  return (
    <section aria-label={names[lane]}>
      <h2>{names[lane]}</h2>
      <ul>
        {cards.map((card) => (
          <li key={card.id}>
            {card.title}
            {lane !== 'done' && <button aria-label={`Move on: ${card.title}`} onClick={() => onMove(card, lane)}>Move on</button>}
          </li>
        ))}
      </ul>
    </section>
  )
})

export function BoardView({ initial }: { initial: Board }) {
  const [board, setBoard] = useState(initial)
  const move = useCallback((card: Card, from: Lane) => {
    const to = lanes[lanes.indexOf(from) + 1]
    if (!to) return
    setBoard((current) => ({ ...current, [from]: current[from].filter((c) => c.id !== card.id), [to]: [...current[to], card] }))
  }, [])
  return (
    <div style={{ display: 'flex', gap: 16 }}>
      {lanes.map((lane) => <Column key={lane} lane={lane} cards={board[lane]} onMove={move} />)}
    </div>
  )
}
