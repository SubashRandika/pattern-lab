import type { MouseEvent, ReactNode } from 'react'

type OverlayProps = { close: () => void; children: ReactNode }

export function Overlay({ close, children }: OverlayProps) {
  const clicked = (event: MouseEvent) => {
    // A click on something inside arrives here too.
    if (event.target === event.currentTarget) close()
  }
  return <div onClick={clicked}>{children}</div>
}

export function Find({ find }: { find: (text: string) => void }) {
  return (
    <form onSubmit={(event) => { event.preventDefault(); find('sunset') }}>
      <button>Find</button>
    </form>
  )
}
