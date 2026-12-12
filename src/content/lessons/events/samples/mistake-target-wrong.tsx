import type { MouseEvent } from 'react'

export function Filter({ choose }: { choose: (filter: string) => void }) {
  const clicked = (event: MouseEvent) => choose((event.target as HTMLButtonElement).value)
  return <button value="sepia" onClick={clicked}><b>Sepia</b></button>
}
