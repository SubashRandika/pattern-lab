import Link from 'next/link'
import { Circle, CircleCheck } from 'lucide-react'

export type LessonSection = { id: string; title: string; href: string; done: boolean }

export function LessonNav({ sections, current }: { sections: LessonSection[]; current: string | null }) {
  return (
    <nav aria-label="Lesson sections">
      <ol className="space-y-0.5">
        {sections.map((s) => (
          <li key={s.id}>
            <Link href={s.href} aria-current={s.id === current ? 'page' : undefined}
              className={`flex items-center gap-2.5 rounded-control px-3 py-2 text-sm ${s.id === current ? 'bg-accent-soft font-medium text-fg' : 'text-fg-2 hover:bg-hover'}`}>
              {s.done ? <CircleCheck aria-hidden className="size-4 shrink-0 text-success" /> : <Circle aria-hidden className="size-4 shrink-0 text-fg-3" />}
              <span>{s.title}<span className="sr-only">{s.done ? ', completed' : ', not completed'}</span></span>
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  )
}
