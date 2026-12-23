import { useEffect, useState } from 'react'

/** Which section the reader is in. */
export function useCurrentSection() {
  const [current, setCurrent] = useState<string | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) setCurrent(entry.target.id)
    }, { root: document, rootMargin: '0px 0px -70% 0px' })
    document.querySelectorAll('article section').forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return current
}
