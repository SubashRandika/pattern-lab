import { Suspense, type ReactNode } from 'react'
import { getLifts } from './resort'

async function OpenLifts() {
  const lifts = await getLifts('larch-valley')
  return <>{lifts.length} lifts are open</>
}

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <header>
        Our resorts.{' '}
        <Suspense fallback="Asking the lifts…">
          <OpenLifts />
        </Suspense>
      </header>
      {children}
    </>
  )
}
