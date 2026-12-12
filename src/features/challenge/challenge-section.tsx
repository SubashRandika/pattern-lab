'use client'
import dynamic from 'next/dynamic'
import { Skeleton } from '@/components/ui/display'
import type { ChallengeCodeProps } from './challenge-code'

// Loaded on demand: the editor and compiler are only needed here.
const ChallengeCode = dynamic(() => import('./challenge-code').then((m) => m.ChallengeCode), {
  ssr: false,
  loading: () => <div className="h-full"><p className="sr-only">Loading the editor</p><Skeleton className="h-full min-h-[520px] w-full" /></div>,
})

export function ChallengeSection(props: ChallengeCodeProps) {
  return <ChallengeCode {...props} />
}
