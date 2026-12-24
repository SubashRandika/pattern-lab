// app/(desk)/error.tsx
'use client'

export default function DeskError({ retry }: { retry: () => void }) {
  return (
    <div role="alert">
      <h1>This page could not be loaded</h1>
      <button onClick={retry}>Try again</button>
    </div>
  )
}
