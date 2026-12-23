import { useCallback, useRef, useState } from 'react'

/** Which section the reader is in. One observer watches every section that `watch` is given. */
export function useCurrentSection() {
  const [current, setCurrent] = useState<string | null>(null)
  const observer = useRef<IntersectionObserver | null>(null)

  const watch = useCallback((section: HTMLElement | null) => {
    if (!section) return
    observer.current ??= new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) setCurrent(entry.target.id)
    }, { root: document, rootMargin: '0px 0px -70% 0px' })
    const watching = observer.current
    watching.observe(section)
    return () => watching.unobserve(section)
  }, [])

  return { current, watch }
}
