import { useState } from 'react'

export type Card = { id: string; title: string; notes: string; open?: boolean }
export type Column = { id: string; title: string; cards: Card[] }

type Place = { column: number; index: number }

export function Board({ start, latest }: { start: Column[]; latest: Column[] }) {
  const [columns, setColumns] = useState(start)
  const [chosen, setChosen] = useState<Place | null>(null)

  const change = ({ column, index }: Place, card: Card) =>
    setColumns(columns.map((c, i) => (i === column ? { ...c, cards: c.cards.map((old, j) => (j === index ? card : old)) } : c)))

  const move = ({ column, index }: Place) => {
    const card = columns[column]?.cards[index]
    if (card) setColumns(columns.map((c, i) => (i === column + 1 ? { ...c, cards: [...c.cards, card] } : c)))
  }

  const card = chosen && columns[chosen.column]?.cards[chosen.index]

  return (
    <>
      <button onClick={() => setColumns(latest)}>Load the latest</button>
      {columns.map((column, c) => (
        <section key={column.id} aria-label={column.title}>
          <h2>{column.title} ({column.cards.length})</h2>
          <ul>
            {column.cards.map((card, i) => (
              <li key={card.id}>
                <button onClick={() => setChosen({ column: c, index: i })}>Choose {card.title}</button>
                {c < columns.length - 1 && <button onClick={() => move({ column: c, index: i })}>Move {card.title} to {columns[c + 1]?.title}</button>}
                <button aria-expanded={!!card.open} onClick={() => change({ column: c, index: i }, { ...card, open: !card.open })}>Notes for {card.title}</button>
                {card.open && <p>{card.notes}</p>}
              </li>
            ))}
          </ul>
        </section>
      ))}
      {chosen && card ? (
        <>
          <h2>Chosen: {card.title}</h2>
          <label>Title <input value={card.title} onChange={(event) => change(chosen, { ...card, title: event.target.value })} /></label>
        </>
      ) : <p>Nothing chosen</p>}
    </>
  )
}
