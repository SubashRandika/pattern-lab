'use client'

import { useSearchParams } from 'next/navigation'
import type { Sailing } from './company'
import { SailingList } from './sailing-list'

export function FilteredSailings({ sailings }: { sailings: Sailing[] }) {
  const to = useSearchParams().get('to')
  return <SailingList sailings={sailings.filter((sailing) => !to || sailing.to === to)} />
}
