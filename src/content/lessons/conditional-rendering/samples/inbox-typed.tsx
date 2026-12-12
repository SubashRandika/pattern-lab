type InboxState =
  | { status: 'loading' }
  | { status: 'failed'; reason: string }
  | { status: 'ready'; messages: string[] }

export function Inbox({ state }: { state: InboxState }) {
  switch (state.status) {
    case 'loading': return <p>Loading…</p>
    case 'failed': return <p role="alert">{state.reason}</p>
    case 'ready': return <ul>{state.messages.map((m) => <li key={m}>{m}</li>)}</ul>
    default: return state satisfies never
  }
}
