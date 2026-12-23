import { formatRoute } from './format-route'

export function RouteNotes({ text }: { text: string }) {
  return <section>{formatRoute(text)}</section>
}
