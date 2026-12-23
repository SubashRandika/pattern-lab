import type { ReactNode } from 'react'
import { getLifts } from './resort'

// app/resorts/layout.tsx, next to loading.tsx
export default async function Layout({ children }: { children: ReactNode }) {
  const lifts = await getLifts('larch-valley')

  return (
    <>
      <header>Our resorts. {lifts.length} lifts are open</header>
      {children}
    </>
  )
}
