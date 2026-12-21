import { useId, type Ref } from 'react'
import type { Task } from './tasks'

/** A card the board can move the focus to. Its ids come from `useId`, so every card has its own. */
export function Card({ ref, task, onDelete }: { ref: Ref<HTMLElement>; task: Task; onDelete: () => void }) {
  const title = useId()
  return (
    <article ref={ref} tabIndex={-1} aria-labelledby={title}>
      <h3 id={title}>{task.title}</h3>
      <button type="button" aria-describedby={title} onClick={onDelete}>Delete</button>
    </article>
  )
}
