import Link from 'next/link'
import { SquareCheck, Square } from 'lucide-react'

export type LessonSection = { id: string; title: string; href: string; done: boolean }

export function LessonNav({ sections, current }: { sections: LessonSection[]; current: string | null }) {
  return (
    <nav aria-label="Lesson sections">
      <ol>
        {sections.map((s, i) => (
          <li key={s.id}>
            <Link href={s.href} aria-current={s.id === current ? 'page' : undefined}
              className={`flex items-center gap-3 rounded-control px-3 py-2 ${s.id === current ? 'bg-hover font-bold' : 'text-fg-2 hover:bg-hover hover:text-fg'}`}>
              {s.done ? <SquareCheck aria-hidden className="size-4 shrink-0 text-fg" /> : <Square aria-hidden className="size-4 shrink-0" />}
              <span>{i + 1}. {s.title}<span className="sr-only">{s.done ? ', completed' : ', not completed'}</span></span>
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  )
}
