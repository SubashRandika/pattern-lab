import { useEffect, useState } from 'react'

export type Task = { id: number; title: string; done: boolean }

export function Tasks({ start }: { start: Task[] }) {
  const [tasks, setTasks] = useState(start)
  const [open, setOpen] = useState(0)
  const [onlyOpen, setOnlyOpen] = useState(false)
  const [visible, setVisible] = useState(start)
  const [chosen, setChosen] = useState<Task | null>(null)

  useEffect(() => setOpen(tasks.filter((task) => !task.done).length), [tasks])

  const filter = () => {
    setOnlyOpen(!onlyOpen)
    setVisible(onlyOpen ? tasks : tasks.filter((task) => !task.done))
  }
  const toggle = (id: number) => setTasks(tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task)))
  const rename = (id: number, title: string) => setTasks(tasks.map((task) => (task.id === id ? { ...task, title } : task)))

  return (
    <>
      <p>{open} open</p>
      <button aria-pressed={onlyOpen} onClick={filter}>Only open tasks</button>
      <ul>
        {visible.map((task) => (
          <li key={task.id}>
            <label><input type="checkbox" checked={task.done} onChange={() => toggle(task.id)} /> {task.title}</label>
            <button onClick={() => setChosen(task)}>Choose {task.title}</button>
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
