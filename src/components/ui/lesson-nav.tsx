import { Circle, CircleCheck } from 'lucide-react'

export type LessonSection = { id: string; title: string; done: boolean }

export function LessonNav({ sections, current, onSelect }: { sections: LessonSection[]; current: string; onSelect: (id: string) => void }) {
  return (
    <nav aria-label="Lesson sections">
      <ol className="space-y-0.5">
        {sections.map((s) => (
          <li key={s.id}>
            <button type="button" onClick={() => onSelect(s.id)} aria-current={s.id === current ? 'step' : undefined}
              className={`flex w-full items-center gap-2.5 rounded-control px-3 py-2 text-left text-sm ${s.id === current ? 'bg-accent-soft font-medium text-fg' : 'text-fg-2 hover:bg-hover'}`}>
              {s.done ? <CircleCheck aria-hidden className="size-4 shrink-0 text-success" /> : <Circle aria-hidden className="size-4 shrink-0 text-fg-3" />}
              <span>{s.title}<span className="sr-only">{s.done ? ', completed' : ', not completed'}</span></span>
            </button>
          </li>
        ))}
      </ol>
    </nav>
  )
}
