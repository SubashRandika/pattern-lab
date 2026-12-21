import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { Card } from './card'
import { CardDialog } from './card-dialog'
import { columns, startTasks, type Column, type Task } from './tasks'
import { Toolbar } from './toolbar'

export function Board({ start = startTasks }: { start?: Task[] }) {
  const [tasks, setTasks] = useState(start)
  const [onlyMine, setOnlyMine] = useState(false)
  const [hideDone, setHideDone] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const cards = useRef(new Map<string, HTMLElement>())
  const headings = useRef(new Map<Column, HTMLElement>())
  const added = useRef(0)
  const shown = tasks.filter((task) => !onlyMine || task.mine)

  function add(title: string, column: Column) {
    const task = { id: `new-${++added.current}`, title, column, mine: true }
    flushSync(() => setTasks([...tasks, task]))
    cards.current.get(task.id)?.focus()
  }

  function remove(task: Task) {
    const inColumn = shown.filter((other) => other.column === task.column)
    const index = inColumn.indexOf(task)
    const next = inColumn[index + 1] ?? inColumn[index - 1]
    const target = next ? cards.current.get(next.id) : headings.current.get(task.column)
    target?.focus()
    setTasks(tasks.filter((other) => other !== task))
  }

  return (
    <div>
      <Toolbar label="Board" tools={[
        { label: 'Add a card', onClick: () => dialog.current?.showModal() },
        { label: 'Only mine', pressed: onlyMine, onClick: () => setOnlyMine(!onlyMine) },
        { label: 'Hide Done', pressed: hideDone, onClick: () => setHideDone(!hideDone) },
      ]} />
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
        {columns.filter((column) => !hideDone || column !== 'Done').map((column) => (
          <section key={column}>
            <h2 tabIndex={-1} ref={(heading) => { if (heading) headings.current.set(column, heading); return () => { headings.current.delete(column) } }}>{column}</h2>
            {shown.filter((task) => task.column === column).map((task) => (
              <Card
                key={task.id} task={task} onDelete={() => remove(task)}
                ref={(card) => { if (card) cards.current.set(task.id, card); return () => { cards.current.delete(task.id) } }}
              />
            ))}
          </section>
        ))}
      </div>
      <CardDialog ref={dialog} onAdd={add} />
    </div>
  )
}
