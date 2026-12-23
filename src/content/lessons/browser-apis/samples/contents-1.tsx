import { useEffect, useState } from 'react'
import type { Section } from './sections'

export function Contents({ sections }: { sections: Section[] }) {
  const [current, setCurrent] = useState<string | null>(null)

  useEffect(() => {
    function measure() {
      for (const section of sections) {
        const box = document.getElementById(section.id)?.getBoundingClientRect()
        if (box && box.top < innerHeight * 0.3 && box.bottom > 0) setCurrent(section.id)
      }
    }
    addEventListener('scroll', measure)
    return () => removeEventListener('scroll', measure)
  }, [sections])

  return (
    <nav aria-label="Contents">
      <ol>{sections.map((section) => <li key={section.id}><a href={`#${section.id}`} aria-current={current === section.id ? 'true' : undefined}>{section.heading}</a></li>)}</ol>
    </nav>
  )
}
