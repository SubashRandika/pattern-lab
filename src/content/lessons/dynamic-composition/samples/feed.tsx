import type { ComponentType } from 'react'

type Event =
  | { id: string; kind: 'sold'; tickets: number }
  | { id: string; kind: 'review'; by: string; stars: number }

const kinds: { [K in Event['kind']]: ComponentType<Extract<Event, { kind: K }>> } = {
  sold: ({ tickets }) => <>{tickets} tickets sold</>,
  review: ({ by, stars }) => <>{by} gave {stars} stars</>,
}

export function Feed({ events }: { events: Event[] }) {
  return (
    <ul>
      {events.map((event) => {
        const Line = kinds[event.kind] as ComponentType<Event>
        return <li key={event.id}><Line {...event} /></li>
      })}
    </ul>
  )
}
