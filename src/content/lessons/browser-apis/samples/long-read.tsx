import { useEffect, useState } from 'react'
import { article, loadSections, type Section } from './sections'
import { ShareButton } from './share-button'
import { useCurrentSection } from './use-current-section'

function Contents({ sections, current }: { sections: Section[]; current: string | null }) {
  return (
    <nav aria-label="Contents" style={{ position: 'sticky', top: 0, background: 'white' }}>
      <ol>
        {sections.map((section) => (
          <li key={section.id}>
            <a href={`#${section.id}`} aria-current={current === section.id ? 'true' : undefined} style={{ fontWeight: current === section.id ? 'bold' : 'normal' }}>{section.heading}</a>
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function LongReadPage({ load = loadSections }: { load?: () => Promise<Section[]> }) {
  const [sections, setSections] = useState<Section[]>([])
  const { current, watch } = useCurrentSection()

  useEffect(() => {
    let ignore = false
    load().then((loaded) => { if (!ignore) setSections(loaded) })
    return () => { ignore = true }
  }, [load])

  return (
    <article>
      <h1>{article.title}</h1>
      <ShareButton title={article.title} url={article.url} />
      <Contents sections={sections} current={current} />
      {sections.length === 0 && <p>Loading the article…</p>}
      {sections.map((section) => (
        <section key={section.id} id={section.id} ref={watch} style={{ minHeight: '90vh' }}>
          <h2>{section.heading}</h2>
          <p>{section.text}</p>
        </section>
      ))}
    </article>
  )
}
