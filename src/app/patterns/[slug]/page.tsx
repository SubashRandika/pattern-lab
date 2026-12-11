import { notFound } from 'next/navigation'
import { PageHeader } from '@/components/ui/display'
import { topics } from '@/content'
import { ExplorerPrototype } from '@/prototypes/explorer'
import { PreviewNote } from '@/prototypes/preview-note'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = () => topics.map(({ slug }) => ({ slug }))
export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  return { title: topics.find((p) => p.slug === slug)?.title }
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  const pattern = topics.find((p) => p.slug === slug)
  if (!pattern) notFound()
  return <><PageHeader title={pattern.title}>{pattern.summary}</PageHeader><PreviewNote>The same example fills every lesson until its content is written.</PreviewNote><ExplorerPrototype lessonId={pattern.id} /></>
}
