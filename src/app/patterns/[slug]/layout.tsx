import type { ReactNode } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { topics } from '@/content'
import { LessonSide } from '@/features/explorer/lesson-side'

export const dynamicParams = false
export const generateStaticParams = () => topics.map(({ slug }) => ({ slug }))

export default async function LessonLayout({ children, params }: { children: ReactNode; params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const topic = topics.find((t) => t.slug === slug)
  if (!topic) notFound()
  return (
    <>
      <header className="mb-6">
        <p className="text-sm"><Link href="/library" className="text-accent underline underline-offset-4">Pattern Library</Link></p>
        <h1 className="mt-1 text-3xl font-semibold md:text-4xl">{topic.title}</h1>
      </header>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-10">
        <LessonSide topic={topic} related={topics.filter((t) => topic.related.includes(t.id)).map(({ slug, title }) => ({ slug, title }))} />
        {children}
      </div>
    </>
  )
}
