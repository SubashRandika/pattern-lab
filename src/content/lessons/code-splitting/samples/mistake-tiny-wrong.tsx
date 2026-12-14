import { lazy, Suspense } from 'react'

const StarIcon = lazy(() => import('./icon'))

export function NoteTitle({ title }: { title: string }) {
  return (
    <h2>
      {title}
      <Suspense fallback={null}><StarIcon /></Suspense>
    </h2>
  )
}
