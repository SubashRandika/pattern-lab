'use client'
import { Region } from '@/components/ui/display'
import { useProgress } from '@/engines/progress/use-progress'
import { SavedProgress } from './saved-progress'

export function SavedProgressCard() {
  const progress = useProgress()
  return <Region><h2 className="mb-1 text-xl">Saved progress</h2><SavedProgress progress={progress} /></Region>
}
