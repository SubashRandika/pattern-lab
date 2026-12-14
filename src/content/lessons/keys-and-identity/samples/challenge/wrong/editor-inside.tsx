import { useState } from 'react'

export type Book = { id: string; title: string }

let made = 0

export function Ranking({ start }: { start: Book[] }) {
  const [books, setBooks] = useState(start)
  const [chosenId, setChosenId] = useState<string | null>(null)
  const [title, setTitle] = useState('')
  const chosen = books.find((book) => book.id === chosenId)

  const add = () => {
    setBooks([{ id: `new-${++made}`, title }, ...books])
    setTitle('')
  }
  const remove = (id: string) => setBooks(books.filter((book) => book.id !== id))
  const moveUp = (index: number) => setBooks(books.map((book, i) => (i === index - 1 ? books[index]! : i === index ? books[index - 1]! : book)))
  const rename = (id: string, title: string) => setBooks(books.map((book) => (book.id === id ? { ...book, title } : book)))

  return (
    <>
      <label>New book <input value={title} onChange={(e) => setTitle(e.target.value)} /></label>
      <button onClick={add}>Add to the top</button>
      <ol>
        {books.map((book, index) => (
          <Row key={book.id} book={book} first={index === 0} onUp={() => moveUp(index)} onRemove={() => remove(book.id)} onEdit={() => setChosenId(book.id)} />
        ))}
      </ol>
      {chosen && <Editor key={chosen.id} book={chosen} onSave={(draft) => rename(chosen.id, draft)} />}
    </>
  )

  function Editor({ book, onSave }: { book: Book; onSave: (title: string) => void }) {
    const [draft, setDraft] = useState(book.title)
    return (
      <section aria-label="Editor">
        <label>Title <input value={draft} onChange={(e) => setDraft(e.target.value)} /></label>
        <button onClick={() => onSave(draft)}>Save</button>
      </section>
    )
  }
}

type RowProps = { book: Book; first: boolean; onUp: () => void; onRemove: () => void; onEdit: () => void }

function Row({ book, first, onUp, onRemove, onEdit }: RowProps) {
  const [note, setNote] = useState('')
  return (
    <li>
      {book.title}
      <input aria-label={`Note for ${book.title}`} value={note} onChange={(e) => setNote(e.target.value)} />
      {!first && <button onClick={onUp}>Move {book.title} up</button>}
      <button onClick={onEdit}>Edit {book.title}</button>
      <button onClick={onRemove}>Remove {book.title}</button>
    </li>
  )
}
