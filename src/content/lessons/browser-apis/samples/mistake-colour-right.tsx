import type { Section } from './sections'

export function Contents({ sections, current }: { sections: Section[]; current: string | null }) {
  return (
    <nav aria-label="Contents">
      <ol>
        {sections.map((section) => (
          <li key={section.id}>
            <a href={`#${section.id}`} aria-current={current === section.id ? 'true' : undefined} style={{ fontWeight: current === section.id ? 'bold' : 'normal' }}>
              {section.heading}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
