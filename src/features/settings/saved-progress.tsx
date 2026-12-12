import type { ReactNode } from 'react'
import type { ProgressSnapshot } from '@/engines/progress/store'

function summary({ status, storage, evidence }: ProgressSnapshot) {
  if (status === 'loading') return 'Checking saved progress…'
  if (storage === 'memory') return 'Your browser is not allowing storage. Progress will be lost when you close this tab.'
  if (storage === 'failed') return 'Your latest progress could not be saved. Your browser may be out of space.'
  if (evidence.length === 0) return 'Nothing saved yet.'
  return `${evidence.length} ${evidence.length === 1 ? 'activity' : 'activities'} saved in this browser.`
}

/** Anything in `children` is announced with it. */
export function SavedProgress({ progress, children }: { progress: ProgressSnapshot; children?: ReactNode }) {
  const { rejected } = progress
  return (
    <div role="status">
      <p className={progress.storage === 'saved' ? 'text-fg-2' : 'text-warning'}>{summary(progress)}</p>
      {rejected > 0 && <p className="mt-1 text-warning">{rejected} saved {rejected === 1 ? 'record' : 'records'} could not be read. Your other progress is not affected.</p>}
      {children}
    </div>
  )
}
