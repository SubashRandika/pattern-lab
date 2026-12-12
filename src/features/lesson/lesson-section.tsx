import type { ReactNode } from 'react'
import { Inline } from '@/components/ui/inline'
import { Tabs } from '@/components/ui/tabs'
import { mistakeLabels, stageLabels } from '@/content/labels'
import type { Lesson } from '@/content/schema'
import type { LineRange } from '@/lib/code'
import type { SectionId } from '@/lib/sections'
import { BeforeAfter, BlockColumn, BlockRows, Sample } from './blocks'
import { Row } from './row'

const lineText = ([from, to]: LineRange) => (from === to ? `Line ${from}` : `Lines ${from}–${to}`)

function Version({ lesson, stage }: { lesson: Lesson; stage: Lesson['implementation'][number] }) {
  return (
    <Row code={<Sample fill topicId={lesson.id} sample={stage.sample} />}>
      <h3 className="text-2xl">{stage.title}</h3>
      <dl className="space-y-4">
        {stage.notes.map((note) => (
          <div key={note.text} className="border-t border-line pt-3">
            <dt className="font-bold">{lineText(note.lines)}</dt>
            <dd><Inline text={note.text} cast={lesson.cast} /></dd>
          </div>
        ))}
      </dl>
    </Row>
  )
}

function Implementation({ lesson, head }: { lesson: Lesson; head: ReactNode }) {
  return (
    <>
      <Row>{head}</Row>
      <Tabs label="Versions" items={lesson.implementation.map((stage, i) => ({ id: stage.sample, label: `${i + 1}. ${stageLabels[stage.stage]}`, content: <Version lesson={lesson} stage={stage} /> }))} />
    </>
  )
}

type Application = NonNullable<Lesson['applications']>[number]

function Applications({ lesson, applications, head }: { lesson: Lesson; applications: Application[]; head: ReactNode }) {
  const withCode = applications.filter((a) => a.sample)
  const others = applications.filter((a) => !a.sample)
  const words = (a: Application) => <><h3 className="text-2xl">{a.title}</h3><p><Inline text={a.why} cast={lesson.cast} /></p></>
  return (
    <div className="divide-y-[3px] divide-fg">
      {withCode.length === 0 && <Row>{head}</Row>}
      {withCode.map((a, i) => <Row key={a.title} code={<Sample fill topicId={lesson.id} sample={a.sample!} />}>{i === 0 && head}{words(a)}</Row>)}
      {others.length > 0 && <ul className="grid gap-x-12 gap-y-10 px-5 py-8 text-[17px] leading-7 md:grid-cols-2 md:px-8 xl:grid-cols-3">{others.map((a) => <li key={a.title} className="space-y-2">{words(a)}</li>)}</ul>}
    </div>
  )
}

function Mistakes({ lesson, head }: { lesson: Lesson; head: ReactNode }) {
  return (
    <div className="divide-y-[3px] divide-fg">
      {lesson.mistakes.map((m, i) => (
        <Row key={m.title} code={<BeforeAfter topicId={lesson.id} before={m.wrong} after={m.right} />}>
          {i === 0 && head}
          <h3 className="text-2xl">{m.title}</h3>
          <p><Inline text={m.why} cast={lesson.cast} /></p>
          <p className="text-fg-2">Kind of mistake: {mistakeLabels[m.kind].toLowerCase()}</p>
        </Row>
      ))}
    </div>
  )
}

/** A section the learner reads, or null when it is an interactive one. */
export function readingSection(lesson: Lesson, section: SectionId, head: ReactNode): ReactNode {
  switch (section) {
    case 'discover': return <BlockRows topicId={lesson.id} blocks={lesson.discover} head={head} />
    case 'concept': return <BlockColumn topicId={lesson.id} blocks={lesson.concept} head={head} />
    case 'implementation': return <Implementation lesson={lesson} head={head} />
    case 'applications': return lesson.applications ? <Applications lesson={lesson} applications={lesson.applications} head={head} /> : null
    case 'mistakes': return <Mistakes lesson={lesson} head={head} />
    default: return null
  }
}
