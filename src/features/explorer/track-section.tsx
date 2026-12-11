'use client'
import { useEffect } from 'react'
import { recordEvidence } from '@/engines/progress/use-progress'
import type { SectionId } from '@/lib/sections'
import { rememberPosition } from './position'

/** Notes that the learner opened this section, so they can come back to it. Draws nothing. */
export function TrackSection({ lessonId, slug, section }: { lessonId: string; slug: string; section: SectionId }) {
  useEffect(() => {
    rememberPosition(slug, section)
    void recordEvidence({ type: 'section-opened', lessonId, section })
  }, [lessonId, slug, section])
  return null
}
