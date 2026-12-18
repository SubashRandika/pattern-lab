'use client'

import { useEffect } from 'react'

// app/parcels/[id]/error.tsx: Next.js puts the route segment inside an error boundary, with this as its fallback.
export default function ParcelError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div role="alert">
      <h2>This parcel could not be loaded.</h2>
      <button onClick={() => retry()}>Try again</button>
    </div>
  )
}
