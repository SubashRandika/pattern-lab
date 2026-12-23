import { useCallback, useRef, useState } from 'react'

export type Section = { id: string; heading: string; text: string }

function useCurrentSection() {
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

function useShare(title: string, url: string) {
  const [message, setMessage] = useState('')
  const [offerCopy, setOfferCopy] = useState(false)

  async function copy() {
    setOfferCopy(false)
    try {
      await navigator.clipboard.writeText(url)
      setMessage('Link copied')
    } catch {
      setMessage('The browser did not let us copy. The address is in the address bar.')
    }
  }

  async function share() {
    setMessage('')
    if (!('share' in navigator)) return copy()
    try {
      await navigator.share({ title, url })
    } catch (error) {
      if (!(error instanceof DOMException && error.name === 'AbortError')) setOfferCopy(true)
    }
  }

  return { share, copy, message, offerCopy }
}

type LongReadProps = { title: string; url: string; sections: Section[] }

export function LongRead({ title, url, sections }: LongReadProps) {
  const { current, watch } = useCurrentSection()
  const { share, copy, message, offerCopy } = useShare(title, url)

  return (
    <article>
      <h1>{title}</h1>
      <button onClick={share}>Share</button>
      {offerCopy && <button onClick={copy}>Copy the link instead</button>}
      <p role="status">{message}</p>
      <nav aria-label="Contents">
        <ol>
          {sections.map((section) => (
            <li key={section.id}><a href={`#${section.id}`} aria-current={current === section.id ? 'true' : undefined}>{section.heading}</a></li>
          ))}
        </ol>
      </nav>
      {sections.map((section) => (
        <section key={section.id} id={section.id} ref={watch} style={{ minHeight: '90vh' }}>
          <h2>{section.heading}</h2>
          <p>{section.text}</p>
        </section>
      ))}
    </article>
  )
}
