import { useState } from 'react'

export type Card = { id: string; title: string; notes: string }
export type Column = { id: string; title: string; cards: Card[] }

type Table = { cards: Record<string, Card>; columns: { id: string; title: string; cardIds: string[] }[] }

/** Flattens what the server sends: every card once, and the columns as lists of ids. */
function flatten(columns: Column[]): Table {
  const cards = Object.fromEntries(columns.flatMap((column) => column.cards).map((card) => [card.id, card]))
  return { cards, columns: columns.map(({ cards, ...column }) => ({ ...column, cardIds: cards.map((card) => card.id) })) }
}

export function Board({ start, latest }: { start: Column[]; latest: Column[] }) {
  const [board, setBoard] = useState(() => flatten(start))
  const [place, setPlace] = useState<{ column: number; index: number } | null>(null)
  const [open, setOpen] = useState(new Set<string>())

  const rename = (card: Card, title: string) => setBoard({ ...board, cards: { ...board.cards, [card.id]: { ...card, title } } })

  const move = (id: string, from: number) => setBoard({
    ...board,
    columns: board.columns.map((column, i) => {
      if (i === from) return { ...column, cardIds: column.cardIds.filter((cardId) => cardId !== id) }
      if (i === from + 1) return { ...column, cardIds: [...column.cardIds, id] }
      return column
    }),
  })

  const toggle = (id: string) => {
    const next = new Set(open)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    setOpen(next)
  }

  const chosenId = place && board.columns[place.column]?.cardIds[place.index]
  const chosen = chosenId ? board.cards[chosenId] : undefined

  return (
    <>
      <button onClick={() => setBoard(flatten(latest))}>Load the latest</button>
      {board.columns.map((column, c) => (
        <section key={column.id} aria-label={column.title}>
          <h2>{column.title} ({column.cardIds.length})</h2>
          <ul>
            {column.cardIds.map((id, index) => {
              const card = board.cards[id]
              const next = board.columns[c + 1]
              if (!card) return null
              return (
                <li key={id}>
                  <button onClick={() => setPlace({ column: c, index })}>Choose {card.title}</button>
                  {next && <button onClick={() => move(id, c)}>Move {card.title} to {next.title}</button>}
                  <button aria-expanded={open.has(id)} onClick={() => toggle(id)}>Notes for {card.title}</button>
                  {open.has(id) && <p>{card.notes}</p>}
                </li>
              )
            })}
          </ul>
        </section>
      ))}
      {chosen ? (
        <>
          <h2>Chosen: {chosen.title}</h2>
          <label>Title <input value={chosen.title} onChange={(event) => rename(chosen, event.target.value)} /></label>
        </>
      ) : <p>Nothing chosen</p>}
    </>
  )
}
