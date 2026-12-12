'use client'
import { Region } from '@/components/ui/display'
import { Input } from '@/components/ui/input'
import { useSetting } from '@/lib/local-setting'
import { learnerName, maxNameLength } from './learner-name'

export function NameCard() {
  const name = useSetting(learnerName)
  return <Region><Input label="Your name" hint="Used to greet you on Lab Overview. Optional." value={name} maxLength={maxNameLength} autoComplete="given-name" className="max-w-sm" onChange={(e) => learnerName.set(e.target.value)} /></Region>
}
