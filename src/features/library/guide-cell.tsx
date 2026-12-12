import Link from 'next/link'
import { PatternFigure } from '@/components/ui/pattern-figure'
import type { Guide } from '@/content/schema'

export type GuideCard = Pick<Guide, 'id' | 'slug' | 'title' | 'summary' | 'figure'> & { /** The lessons it compares. */ lessons: string[] }

/** One comparison guide. The whole row opens it. */
export function GuideRow({ guide }: { guide: GuideCard }) {
  return (
    <li className="group relative grid items-center gap-x-8 gap-y-3 border-b border-line px-5 py-5 md:grid-cols-[8rem_minmax(0,1fr)] md:px-8">
      <PatternFigure marks={guide.figure} className="h-20 w-32" />
      <div>
        <h3 className="text-2xl"><Link href={`/guides/${guide.slug}`} className="underline-offset-4 after:absolute after:inset-0 group-hover:underline">{guide.title}</Link></h3>
        <p className="mt-1">{guide.summary}</p>
      </div>
    </li>
  )
}
