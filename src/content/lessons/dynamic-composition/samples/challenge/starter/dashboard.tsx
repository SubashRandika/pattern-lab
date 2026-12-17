export type Widget = { id: string; kind: string; title: string; value?: number; items?: string[] }

const Total = ({ title, value }: Widget) => <section aria-label={title}><h2>{title}</h2><p>{value}</p></section>
const List = ({ title, items = [] }: Widget) => <section aria-label={title}><h2>{title}</h2><ul>{items.map((item) => <li key={item}>{item}</li>)}</ul></section>
const Note = ({ title }: Widget) => <section aria-label={title}><h2>{title}</h2><textarea aria-label={`Text of ${title}`} /></section>

export function Dashboard({ widgets }: { widgets: Widget[] }) {
  return widgets.map((widget, place) => {
    switch (widget.kind) {
      case 'total': return <Total key={place} {...widget} />
      case 'list': return <List key={place} {...widget} />
      case 'note': return <Note key={place} {...widget} />
      default: return null
    }
  })
}
