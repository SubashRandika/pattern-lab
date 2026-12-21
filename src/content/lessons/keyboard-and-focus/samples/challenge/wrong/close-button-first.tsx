import { useId, useRef, useState, type FormEvent, type KeyboardEvent, type Ref } from 'react'
import { flushSync } from 'react-dom'

export type Column = 'To do' | 'Doing' | 'Done'
export type Task = { id: string; title: string; column: Column; mine: boolean }
const columns: Column[] = ['To do', 'Doing', 'Done']
type Tool = { label: string; pressed?: boolean; onClick: () => void }

function Toolbar({ label, tools }: { label: string; tools: Tool[] }) {
  const [active, setActive] = useState(0)
  const buttons = useRef<(HTMLButtonElement | null)[]>([])
  function move(event: KeyboardEvent) {
    const last = tools.length - 1
    const targets: Record<string, number> = { ArrowRight: active === last ? 0 : active + 1, ArrowLeft: active === 0 ? last : active - 1, Home: 0, End: last }
    const to = targets[event.key]
    if (to === undefined) return
    event.preventDefault()
    setActive(to)
    buttons.current[to]?.focus()
  }
  return (
    <div role="toolbar" aria-label={label} onKeyDown={move}>
      {tools.map((tool, index) => (
        <button
          key={tool.label} type="button" ref={(button) => { buttons.current[index] = button }}
          tabIndex={index === active ? 0 : -1} aria-pressed={tool.pressed}
          onFocus={() => setActive(index)} onClick={tool.onClick}
        >
          {tool.label}
        </button>
      ))}
    </div>
  )
}

function Card({ ref, task, onDelete }: { ref: Ref<HTMLElement>; task: Task; onDelete: () => void }) {
  const title = useId()
  return (
    <article ref={ref} tabIndex={-1} aria-labelledby={title}>
      <h3 id={title}>{task.title}</h3>
      <button type="button" aria-describedby={title} onClick={onDelete}>Delete</button>
    </article>
  )
}

function CardDialog({ ref, onAdd }: { ref: Ref<HTMLDialogElement>; onAdd: (title: string, column: Column) => void }) {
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
      <button type="button" aria-label="Close" onClick={(event) => event.currentTarget.closest('dialog')?.close()}>×</button>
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

export function Board({ start }: { start: Task[] }) {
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
      <CardDialog ref={dialog} onAdd={add} />
    </div>
  )
}
