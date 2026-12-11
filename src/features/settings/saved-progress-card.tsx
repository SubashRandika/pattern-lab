'use client'
import { Card } from '@/components/ui/display'
import { useProgress } from '@/engines/progress/use-progress'
import { SavedProgress } from './saved-progress'

export function SavedProgressCard() {
  const progress = useProgress()
  return <Card className="mt-4"><h2 className="mb-1 font-semibold">Saved progress</h2><SavedProgress progress={progress} /></Card>
}
