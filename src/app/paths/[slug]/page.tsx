import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Card } from '@/components/ui/display'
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

export default async function Page({ params }: Props) {
  const { slug } = await params
  const path = paths.find((p) => p.slug === slug)
  if (!path) notFound()
  return (
    <>
      <header className="mb-8">
        <p className="text-sm"><Link href="/paths" className="text-accent underline underline-offset-4">Learning Paths</Link></p>
        <h1 className="mt-1 text-3xl font-semibold md:text-4xl">{path.title}</h1>
        <p className="mt-2 max-w-2xl text-fg-2">{path.summary}</p>
      </header>
      <div className="grid items-start gap-6 lg:grid-cols-[3fr_2fr]">
        <Card className="md:p-7"><h2 className="mb-5 text-xl font-semibold">Lessons</h2><PathTrack lessons={lessonsIn(path)} /></Card>
        <div className="space-y-6">
          <Card><h2 className="mb-4 text-xl font-semibold">Progress</h2><PathProgress lessonIds={path.lessons} /><p className="mt-3 text-sm text-fg-2">Reach Proficient in every lesson to complete this path.</p></Card>
          <Card><h2 className="mb-2 text-xl font-semibold">You will be able to</h2><ul className="list-disc space-y-1 pl-5 text-fg-2">{path.objectives.map((o) => <li key={o}>{o}</li>)}</ul></Card>
          <Card><h2 className="mb-2 text-xl font-semibold">Before you start</h2><ul className="list-disc space-y-1 pl-5 text-fg-2">{path.prerequisites.map((p) => <li key={p}>{p}</li>)}</ul></Card>
        </div>
      </div>
    </>
  )
}
