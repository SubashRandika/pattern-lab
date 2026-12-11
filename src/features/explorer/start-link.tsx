'use client'
import Link from 'next/link'
import { buttonClass } from '@/components/ui/button'
import { useSetting } from '@/lib/local-setting'
import { findSection, sections } from '@/lib/sections'
import { position } from './position'

export function StartLink({ slug }: { slug: string }) {
  const saved = findSection(useSetting(position).sections[slug])
  return <Link href={`/patterns/${slug}/${(saved ?? sections[0]).id}`} className={buttonClass('primary')}>{saved ? `Continue: ${saved.title}` : 'Start the lesson'}</Link>
}
