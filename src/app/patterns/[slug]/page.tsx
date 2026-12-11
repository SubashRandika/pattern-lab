import { notFound } from 'next/navigation'
import { PageHeader } from '@/components/ui/display'
import { patterns } from '@/prototypes/data'
import { ExplorerPrototype } from '@/prototypes/explorer'
import { PreviewNote } from '@/prototypes/preview-note'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = () => patterns.map(({ slug }) => ({ slug }))
export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  return { title: patterns.find((p) => p.slug === slug)?.title }
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  const pattern = patterns.find((p) => p.slug === slug)
  if (!pattern) notFound()
  return <><PageHeader title={pattern.title}>{pattern.summary}</PageHeader><PreviewNote>The same example fills every lesson until its content is written.</PreviewNote><ExplorerPrototype /></>
}
