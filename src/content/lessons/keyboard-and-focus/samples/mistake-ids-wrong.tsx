import type { Task } from './tasks'

export function Card({ task, onDelete }: { task: Task; onDelete: () => void }) {
  return (
    <article>
      <h3 id="card-title">{task.title}</h3>
      <button type="button" aria-describedby="card-title" onClick={onDelete}>Delete</button>
    </article>
  )
}
