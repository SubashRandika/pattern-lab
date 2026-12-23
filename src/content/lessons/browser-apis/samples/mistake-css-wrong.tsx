import { useCallback, useState } from 'react'

function useWidth<T extends Element>() {
  const [width, setWidth] = useState(0)
  const watch = useCallback((element: T | null) => {
    if (!element) return
    const observer = new ResizeObserver(([entry]) => setWidth(entry!.contentRect.width))
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  return [watch, width] as const
}

/** Facts beside the text: two columns when there is room. */
export function FactBox({ facts }: { facts: string[] }) {
  const [watch, width] = useWidth<HTMLElement>()
  return (
    <aside ref={watch}>
      <ul style={{ display: 'grid', gridTemplateColumns: width >= 400 ? '1fr 1fr' : '1fr' }}>
        {facts.map((fact) => <li key={fact}>{fact}</li>)}
      </ul>
    </aside>
  )
}
