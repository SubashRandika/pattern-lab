import { useCallback, useRef, useState } from 'react'

/** A watcher for elements: a ref callback starts it for each one, and its cleanup stops it. */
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
/** A request to the person: from a click, asked whether it exists, with an answer for no. */
export async function share(title: string, url: string, onRefused: () => void) {
  if (!('share' in navigator)) return onRefused()
  try { await navigator.share({ title, url }) } catch (error) {
    if (!(error instanceof DOMException && error.name === 'AbortError')) onRefused()
  }
}
