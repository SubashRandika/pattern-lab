import { useEffect, useState } from 'react'

export type Task = { id: number; title: string; done: boolean }

export function Tasks({ start }: { start: Task[] }) {
  const [tasks, setTasks] = useState(start)
  const [onlyOpen, setOnlyOpen] = useState(false)
  const [chosenId, setChosenId] = useState<Task['id'] | null>(null)

  const open = tasks.filter((task) => !task.done)
  const [count, setCount] = useState(open.length)
  useEffect(() => setCount(open.length), [open.length])
  const visible = onlyOpen ? open : tasks
  const chosen = tasks.find((task) => task.id === chosenId)

  const toggle = (id: number) => setTasks(tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task)))
  const rename = (id: number, title: string) => setTasks(tasks.map((task) => (task.id === id ? { ...task, title } : task)))

  return (
    <>
      <p>{count} open</p>
      <button aria-pressed={onlyOpen} onClick={() => setOnlyOpen(!onlyOpen)}>Only open tasks</button>
      <ul>
        {visible.map((task) => (
          <li key={task.id}>
            <label><input type="checkbox" checked={task.done} onChange={() => toggle(task.id)} /> {task.title}</label>
            <button onClick={() => setChosenId(task.id)}>Choose {task.title}</button>
          </li>
        ))}
      </ul>
      {chosen && (
        <>
          <h2>Chosen: {chosen.title}</h2>
          <label>New title <input value={chosen.title} onChange={(event) => rename(chosen.id, event.target.value)} /></label>
        </>
      )}
    </>
  )
}
