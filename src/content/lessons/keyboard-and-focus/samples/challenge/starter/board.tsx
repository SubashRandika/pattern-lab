import { useState } from 'react'

export type Column = 'To do' | 'Doing' | 'Done'
export type Task = { id: string; title: string; column: Column; mine: boolean }
const columns: Column[] = ['To do', 'Doing', 'Done']

export function Board({ start }: { start: Task[] }) {
  const [tasks, setTasks] = useState(start)
  const [onlyMine, setOnlyMine] = useState(false)
  const [hideDone, setHideDone] = useState(false)
  const [adding, setAdding] = useState(false)
  const [title, setTitle] = useState('')
  const [column, setColumn] = useState<Column>('To do')
  const shown = tasks.filter((task) => !onlyMine || task.mine)

  function add() {
    if (!title.trim()) return
    setTasks([...tasks, { id: `new-${tasks.length}`, title, column, mine: true }])
    setTitle('')
    setAdding(false)
  }

  return (
    <div>
      <div>
        <button type="button" onClick={() => setAdding(true)}>Add a card</button>
        <button type="button" aria-pressed={onlyMine} onClick={() => setOnlyMine(!onlyMine)}>Only mine</button>
        <button type="button" aria-pressed={hideDone} onClick={() => setHideDone(!hideDone)}>Hide Done</button>
      </div>
      {columns.filter((c) => !hideDone || c !== 'Done').map((c) => (
        <section key={c}>
          <h2>{c}</h2>
          {shown.filter((task) => task.column === c).map((task) => (
            <article key={task.id}>
              <h3 id="card-title">{task.title}</h3>
              <button type="button" aria-describedby="card-title" onClick={() => setTasks(tasks.filter((other) => other !== task))}>Delete</button>
            </article>
          ))}
        </section>
      ))}
      {adding && (
        <div className="box">
          <h2>Add a card</h2>
          <label>Title <input value={title} onChange={(event) => setTitle(event.target.value)} /></label>
          <label>
            Column
            <select value={column} onChange={(event) => setColumn(event.target.value as Column)}>
              {columns.map((c) => <option key={c}>{c}</option>)}
            </select>
          </label>
          <button type="button" onClick={add}>Add the card</button>
          <button type="button" onClick={() => setAdding(false)}>Cancel</button>
        </div>
      )}
    </div>
  )
}
