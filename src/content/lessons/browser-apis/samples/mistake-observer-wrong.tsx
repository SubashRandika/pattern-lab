import { useState } from 'react'

/** Counts how often a reader reaches the diagram, for the editors. */
export function HiveDiagram() {
  const [reached, setReached] = useState(0)

  return (
    <figure data-reached={reached} ref={(figure) => {
      if (!figure) return
      const observer = new IntersectionObserver(([entry]) => { if (entry!.isIntersecting) setReached((count) => count + 1) })
      observer.observe(figure)
      return () => observer.disconnect()
    }}>
      The waggle dance, step by step. Reached {reached} times.
    </figure>
  )
}
