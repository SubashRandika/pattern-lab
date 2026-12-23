import { useLayoutEffect, useRef } from 'react'

export function FeedingLog({ entries }: { entries: string[] }) {
  const list = useRef<HTMLUListElement>(null)

  useLayoutEffect(() => {
    const { scrollHeight } = list.current!
    list.current!.scrollTop = scrollHeight
  }, [entries])

  return (
    <ul
      ref={list}
      tabIndex={0}
      aria-label="Feeding log"
      style={{ height: 90, overflow: 'auto' }}
    >
      {entries.map((entry) => <li key={entry}>{entry}</li>)}
    </ul>
  )
}
