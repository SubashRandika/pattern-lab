import { useState } from 'react'
import { columns, startTasks, type Column } from './tasks'

export function Board() {
  const [tasks, setTasks] = useState(startTasks)
  const [onlyMine, setOnlyMine] = useState(false)
  const [hideDone, setHideDone] = useState(false)
  const [adding, setAdding] = useState(false)
  const [title, setTitle] = useState('')
  const shown = tasks.filter((task) => !onlyMine || task.mine)

  function add() {
    if (!title.trim()) return
    setTasks([...tasks, { id: `new-${tasks.length}`, title, column: 'To do' as Column, mine: true }])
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
      {columns.filter((column) => !hideDone || column !== 'Done').map((column) => (
        <section key={column}>
          <h2>{column}</h2>
          {shown.filter((task) => task.column === column).map((task) => (
            <article key={task.id}>
              <h3>{task.title}</h3>
              <button type="button" onClick={() => setTasks(tasks.filter((other) => other !== task))}>Delete</button>
            </article>
          ))}
        </section>
      ))}
      {adding && (
        <div className="box" role="dialog" aria-label="Add a card" onKeyDown={(event) => { if (event.key === 'Escape') setAdding(false) }}>
          <h2>Add a card</h2>
          <label>Title <input autoFocus value={title} onChange={(event) => setTitle(event.target.value)} /></label>
          <button type="button" onClick={add}>Add the card</button>
          <button type="button" onClick={() => setAdding(false)}>Cancel</button>
        </div>
      )}
    </div>
  )
}
