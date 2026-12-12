import { notFound } from 'next/navigation'
import { Page, PageHeader, Region } from '@/components/ui/display'
import { lessonsIn, paths } from '@/content'
import { PathProgress } from '@/features/paths/path-progress'
import { PathTrack } from '@/features/progress/path-track'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = () => paths.map(({ slug }) => ({ slug }))
export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  return { title: paths.find((p) => p.slug === slug)?.title }
}

export default async function PathPage({ params }: Props) {
  const { slug } = await params
  const path = paths.find((p) => p.slug === slug)
  if (!path) notFound()
  return (
    <Page>
      <PageHeader title={path.title}>{path.summary}</PageHeader>
      <div className="grid items-start gap-x-16 gap-y-4 lg:grid-cols-[3fr_2fr]">
        <Region><h2 className="mb-6 text-2xl">Lessons</h2><PathTrack lessons={lessonsIn(path)} /></Region>
        <div>
          <Region><h2 className="mb-4 text-2xl">Progress</h2><PathProgress lessonIds={path.lessons} /><p className="mt-3 text-fg-2">Reach Proficient in every lesson to complete this path.</p></Region>
          <Region><h2 className="mb-3 text-2xl">You will be able to</h2><ul className="list-disc space-y-1.5 pl-5">{path.objectives.map((o) => <li key={o}>{o}</li>)}</ul></Region>
          <Region><h2 className="mb-3 text-2xl">Before you start</h2><ul className="list-disc space-y-1.5 pl-5">{path.prerequisites.map((p) => <li key={p}>{p}</li>)}</ul></Region>
        </div>
      </div>
    </Page>
  )
}
