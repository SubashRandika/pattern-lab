import type { ReactNode } from 'react'
import { Card } from '@/components/ui/display'
import { Inline } from '@/components/ui/inline'
import { Tabs } from '@/components/ui/overlays'
import { mistakeLabels, stageLabels } from '@/content/labels'
import type { Lesson } from '@/content/schema'
import type { LineRange } from '@/lib/code'
import type { SectionId } from '@/lib/sections'
import { BeforeAfter, Blocks, Sample } from './blocks'

const lineText = ([from, to]: LineRange) => (from === to ? `Line ${from}` : `Lines ${from}–${to}`)

function Version({ topicId, stage }: { topicId: string; stage: Lesson['implementation'][number] }) {
  return (
    <>
      <h3 className="mb-3 text-xl font-semibold">{stage.title}</h3>
      <dl className="mb-4 max-w-2xl space-y-2">
        {stage.notes.map((note) => (
          <div key={note.text} className="sm:flex sm:gap-4">
            <dt className="w-24 shrink-0 font-mono text-xs leading-7 text-fg-2">{lineText(note.lines)}</dt>
            <dd className="leading-7"><Inline text={note.text} /></dd>
          </div>
        ))}
      </dl>
      <Sample topicId={topicId} sample={stage.sample} numbered />
    </>
  )
}

function Implementation({ lesson }: { lesson: Lesson }) {
  return <Tabs label="Versions" items={lesson.implementation.map((stage, i) => ({ id: stage.sample, label: `${i + 1}. ${stageLabels[stage.stage]}`, content: <Version topicId={lesson.id} stage={stage} /> }))} />
}

function Applications({ lesson }: { lesson: Lesson }) {
  return (
    <ul className="space-y-4">
      {lesson.applications.map((a) => (
        <li key={a.title}>
          <Card>
            <h3 className="mb-1 text-xl font-semibold">{a.title}</h3>
            <p className="max-w-2xl leading-7 text-fg-2"><Inline text={a.why} /></p>
            {a.sample && <div className="mt-4"><Sample topicId={lesson.id} sample={a.sample} /></div>}
          </Card>
        </li>
      ))}
    </ul>
  )
}

function Mistakes({ lesson }: { lesson: Lesson }) {
  return (
    <ul className="space-y-12">
      {lesson.mistakes.map((m) => (
        <li key={m.title}>
          <p className="mb-1 font-mono text-xs text-violet-text">{mistakeLabels[m.kind]}</p>
          <h3 className="mb-2 text-xl font-semibold">{m.title}</h3>
          <p className="mb-4 max-w-2xl leading-7"><Inline text={m.why} /></p>
          <BeforeAfter topicId={lesson.id} before={m.wrong} after={m.right} />
        </li>
      ))}
    </ul>
  )
}

/** A section the learner reads, or null when it is an interactive one. */
export function readingSection(lesson: Lesson, section: SectionId): ReactNode {
  switch (section) {
    case 'discover': return <Blocks topicId={lesson.id} blocks={lesson.discover} />
    case 'concept': return <Blocks topicId={lesson.id} blocks={lesson.concept} />
    case 'implementation': return <Implementation lesson={lesson} />
    case 'applications': return <Applications lesson={lesson} />
    case 'mistakes': return <Mistakes lesson={lesson} />
    default: return null
  }
}
