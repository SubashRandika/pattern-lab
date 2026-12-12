'use client'
import Link from 'next/link'
import { buttonClass } from '@/components/ui/button'
import { useSetting } from '@/lib/local-setting'
import { findSection, type SectionId } from '@/lib/sections'
import { position } from './position'

export function StartLink({ slug, sections }: { slug: string; sections: readonly SectionId[] }) {
  const place = findSection(useSetting(position).sections[slug])
  const saved = place && sections.includes(place.id) ? place : undefined
  return <Link href={`/patterns/${slug}/${saved?.id ?? sections[0]}`} className={buttonClass('primary')}>{saved ? `Continue: ${saved.title}` : 'Start the lesson'}</Link>
}
