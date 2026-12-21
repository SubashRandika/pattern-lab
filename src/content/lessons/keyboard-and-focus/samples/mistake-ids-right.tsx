import { useId } from 'react'
import type { Task } from './tasks'

export function Card({ task, onDelete }: { task: Task; onDelete: () => void }) {
  const title = useId()
  return (
    <article>
      <h3 id={title}>{task.title}</h3>
      <button type="button" aria-describedby={title} onClick={onDelete}>Delete</button>
    </article>
  )
}
