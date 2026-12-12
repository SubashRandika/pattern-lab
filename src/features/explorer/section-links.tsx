import Link from 'next/link'
import { buttonClass } from '@/components/ui/button'
import { sections, type Section } from '@/lib/sections'

/** The sections before and after this one. */
export function SectionLinks({ slug, current }: { slug: string; current: Section }) {
  const index = sections.indexOf(current)
  const previous = sections[index - 1]
  const next = sections[index + 1]
  return (
    <nav aria-label="Previous and next" className="flex flex-wrap justify-between gap-3">
      <Link href={previous ? `/patterns/${slug}/${previous.id}` : `/patterns/${slug}`} className={buttonClass('ghost')}>{previous ? 'Previous' : 'About this lesson'}</Link>
      <Link href={next ? `/patterns/${slug}/${next.id}` : '/library'} className={buttonClass()}>{next ? 'Next section' : 'Back to the library'}</Link>
    </nav>
  )
}
