import { notFound } from 'next/navigation'
import { Note } from '@/components/ui/display'
import { Inline } from '@/components/ui/inline'
import { ScrollArea } from '@/components/ui/scroll-area'
import { castFor, lessonFor, sampleCode, sampleSource, sceneCode, topics } from '@/content'
import { challengeLabels, difficultyLabels } from '@/content/labels'
import { Assessment } from '@/features/assessment/assessment'
import { ChallengeHelp, Solution } from '@/features/challenge/challenge-help'
import { ChallengeSection } from '@/features/challenge/challenge-section'
import { LessonHead } from '@/features/explorer/lesson-head'
import { PlaygroundSection } from '@/features/explorer/playground-section'
import { SectionLinks } from '@/features/explorer/section-links'
import { TrackSection } from '@/features/explorer/track-section'
import { VisualExperiment } from '@/features/explorer/visual-experiment'
import { WhatsNext } from '@/features/explorer/whats-next'
import { BlockRows } from '@/features/lesson/blocks'
import { CompleteSection } from '@/features/lesson/complete-section'
import { readingSection } from '@/features/lesson/lesson-section'
import { findSection } from '@/lib/sections'

const fileName = (sample: string) => sample.split('/').at(-1)!

type Props = { params: Promise<{ slug: string; section: string }> }
export const dynamicParams = false
export const generateStaticParams = () => topics.flatMap(({ slug, sections }) => sections.map((section) => ({ slug, section })))
export async function generateMetadata({ params }: Props) {
  const { slug, section } = await params
  return { title: `${findSection(section)?.title}: ${topics.find((t) => t.slug === slug)?.title}` }
}

export default async function SectionPage({ params }: Props) {
  const { slug, section: sectionId } = await params
  const topic = topics.find((t) => t.slug === slug)
  const section = findSection(sectionId)
  if (!topic || !section || !topic.sections.includes(section.id)) notFound()
  const lesson = lessonFor(topic.id)
  const cast = castFor(topic.id)
  const ref = { id: topic.id, slug, sections: topic.sections }
  const isLast = section.id === topic.sections.at(-1)
  const head = <LessonHead lesson={{ ...ref, title: topic.title }} current={section.id} titled={section.id !== 'visualize' && section.id !== 'playground' && section.id !== 'challenge'} />
  const links = <SectionLinks lesson={ref} current={section} />
  const track = <TrackSection lessonId={topic.id} slug={slug} section={section.id} />

  if (lesson?.scene && section.id === 'visualize') {
    return (
      <section aria-labelledby="section-title" className="workspace workspace-viz linked">
        {track}
        <div className="ws-head px-5 pb-4 pt-6 md:px-8">{head}<h2 id="section-title" className="sr-only">{section.title}</h2></div>
        <VisualExperiment key={topic.id} lessonId={topic.id} scene={lesson.scene} cast={cast} code={await sceneCode(topic.id)} />
        <div className="ws-foot border-t border-line px-3 py-3 md:px-5">{links}</div>
      </section>
    )
  }

  if (lesson?.playground && section.id === 'playground') {
    const { files, entry, component, tryThis } = lesson.playground
    return (
      <section aria-labelledby="section-title" className="workspace workspace-fixed linked">
        {track}
        <div className="ws-head px-5 pb-4 pt-6 md:px-8">{head}<h2 id="section-title" className="sr-only">{section.title}</h2></div>
        <ScrollArea label="Try this" className="ws-text px-5 pb-6 md:px-8">
          <h3 className="mb-4 text-3xl">Try this</h3>
          <ul className="border-b border-line">{tryThis.map((idea) => <li key={idea} className="border-t border-line py-3"><Inline text={idea} cast={cast} /></li>)}</ul>
          <p className="mt-4 text-fg-2">Code runs as you type. Press Ctrl + Enter to run it now.</p>
        </ScrollArea>
        <div className="ws-main min-h-0 min-w-0 border-line lg:border-l">
          <PlaygroundSection lessonId={lesson.id} entry={entry} component={component} cast={cast} files={Object.fromEntries(files.map((file) => [file, sampleSource(lesson.id, file)]))} />
        </div>
        <div className="ws-foot border-t border-line px-3 py-3 md:px-5">{links}</div>
      </section>
    )
  }

  if (lesson?.challenge && section.id === 'challenge') {
    const { title, kind, objective, brief, instructions, hints, starter, solution, spec, explanation } = lesson.challenge
    return (
      <>
        <section aria-labelledby="section-title" className="workspace workspace-fixed workspace-challenge linked">
          {track}
          <div className="ws-head px-5 pb-4 pt-6 md:px-8">{head}<h2 id="section-title" className="sr-only">{section.title}</h2></div>
          <div className="ws-text space-y-6 px-5 pb-6 md:px-8">
            <div className="space-y-3">
              <h3 className="text-3xl">{title}</h3>
              <p className="text-fg-2">{challengeLabels[kind]}. {difficultyLabels[topic.difficulty]}.</p>
              <p><Inline text={brief} cast={cast} /></p>
              <p className="text-fg-2">Goal: {topic.objectives[objective]}</p>
            </div>
            <div>
              <h4 className="font-display text-xl font-bold">What it must do</h4>
              <ul className="mt-2 border-b border-line">{instructions.map((text) => <li key={text} className="border-t border-line py-2.5"><Inline text={text} cast={cast} /></li>)}</ul>
            </div>
            <ChallengeHelp lessonId={lesson.id} hints={hints} cast={cast} />
          </div>
          <div className="ws-main min-h-0 min-w-0 border-line lg:border-l">
            <ChallengeSection lesson={ref} target={fileName(solution[0]!)} spec={sampleSource(lesson.id, spec)} cast={cast}
              files={Object.fromEntries(starter.map((file) => [fileName(file), sampleSource(lesson.id, file)]))} />
          </div>
          <div className="ws-foot border-t border-line px-3 py-3 md:px-5">{links}</div>
        </section>
        <Solution lessonId={lesson.id}><div className="linked"><BlockRows topicId={lesson.id} blocks={explanation} head={<h2 className="text-4xl">Our solution</h2>} /></div></Solution>
        <WhatsNext topic={topic} />
      </>
    )
  }

  if (lesson && section.id === 'assessment') {
    const files = new Set(lesson.assessment.flatMap((q) => ('sample' in q ? q.sample : [])))
    return (
      <>
      <section aria-labelledby="section-title" className="linked">
        {track}
        <Assessment lesson={ref} title={section.title} about={section.about} head={head} questions={lesson.assessment} objectives={topic.objectives} cast={cast}
          code={Object.fromEntries(await Promise.all([...files].map(async (file) => [file, await sampleCode(lesson.id, file)] as const)))} />
        <div className="border-t-[3px] border-fg px-5 py-6 md:px-8">{links}</div>
      </section>
      {isLast && <WhatsNext topic={topic} />}
      </>
    )
  }

  const opening = <><div className="mb-6">{head}</div><h2 id="section-title" className="text-4xl">{section.title}</h2><p className="text-lg text-fg-2">{section.about}</p></>
  const reading = lesson && readingSection(lesson, section.id, opening)
  return (
    <section aria-labelledby="section-title" className="linked">
      {track}
      {reading || <div className="space-y-5 px-5 py-8 md:px-8">{opening}<Note label="Coming soon">This section is not ready yet.</Note></div>}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t-[3px] border-fg px-5 py-6 md:px-8">
        {reading && <CompleteSection lessonId={topic.id} section={section.id} />}
        <div className="ml-auto">{links}</div>
      </div>
    </section>
  )
}
