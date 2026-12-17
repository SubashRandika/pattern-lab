import { useState, type ComponentType } from 'react'

export type Widget = { id: string; kind: string; title: string; value?: number; items?: string[] }
type Kinds = Record<string, ComponentType<Widget>>

const Total = ({ title, value }: Widget) => <section aria-label={title}><h2>{title}</h2><p>{value}</p></section>
const List = ({ title, items = [] }: Widget) => <section aria-label={title}><h2>{title}</h2><ul>{items.map((item) => <li key={item}>{item}</li>)}</ul></section>
const Note = ({ title }: Widget) => <section aria-label={title}><h2>{title}</h2><textarea aria-label={`Text of ${title}`} /></section>
const Unknown = ({ title }: Widget) => <section aria-label={title}><h2>{title}</h2><p>This widget cannot be shown here.</p></section>

const standardKinds: Kinds = { total: Total, list: List, note: Note }

export function Dashboard({ widgets: saved, kinds: ownKinds }: { widgets: Widget[]; kinds?: Kinds }) {
  const [widgets] = useState(saved)
  if (widgets.length === 0) return <p>No widgets yet.</p>
  const kinds = { ...standardKinds, ...ownKinds }
  return widgets.map((widget) => {
    const Part = Object.hasOwn(kinds, widget.kind) ? kinds[widget.kind]! : Unknown
    return <Part key={widget.id} {...widget} />
  })
}
