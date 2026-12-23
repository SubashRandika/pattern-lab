import { useEffect, useRef, useState } from 'react'

export type Section = { id: string; heading: string; text: string }

type LongReadProps = { title: string; url: string; sections: Section[] }

export function LongRead({ title, url, sections }: LongReadProps) {
  const [current, setCurrent] = useState<string | null>(null)
  const [failed, setFailed] = useState(false)
  const article = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) setCurrent(entry.target.id)
    }, { root: document, rootMargin: '0px 0px -70% 0px' })
    article.current?.querySelectorAll('section').forEach((section) => observer.observe(section))
  }, [])

  async function share() {
    try {
      await navigator.share({ title, url })
      setFailed(false)
    } catch {
      setFailed(true)
    }
  }

  return (
    <article ref={article}>
      <h1>{title}</h1>
      <button onClick={share}>Share</button>
      <p role="status">{failed ? 'Sharing failed' : ''}</p>
      <nav aria-label="Contents">
        <ol>
          {sections.map((section) => (
            <li key={section.id}><a href={`#${section.id}`} aria-current={current === section.id ? 'true' : undefined}>{section.heading}</a></li>
          ))}
        </ol>
      </nav>
      {sections.map((section) => (
        <section key={section.id} id={section.id} style={{ minHeight: '90vh' }}>
          <h2>{section.heading}</h2>
          <p>{section.text}</p>
        </section>
      ))}
    </article>
  )
}
