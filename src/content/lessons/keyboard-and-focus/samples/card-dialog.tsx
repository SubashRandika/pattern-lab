import { useId, type FormEvent, type Ref } from 'react'
import { columns, type Column } from './tasks'

/** The browser's own dialog. `showModal` puts the focus inside, and the page behind is out of reach until it closes. */
export function CardDialog({ ref, onAdd }: { ref: Ref<HTMLDialogElement>; onAdd: (title: string, column: Column) => void }) {
  const heading = useId()
  const hint = useId()

  function add(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    form.closest('dialog')?.close()
    onAdd(String(data.get('title')), data.get('column') as Column)
    form.reset()
  }

  return (
    <dialog ref={ref} aria-labelledby={heading}>
      <h2 id={heading}>Add a card</h2>
      <form onSubmit={add}>
        <label>Title <input name="title" required aria-describedby={hint} /></label>
        <p id={hint}>A few words: they are the card’s name.</p>
        <label>Column <select name="column">{columns.map((column) => <option key={column}>{column}</option>)}</select></label>
        <button>Add the card</button>
        <button type="button" onClick={(event) => event.currentTarget.closest('dialog')?.close()}>Cancel</button>
      </form>
    </dialog>
  )
}
