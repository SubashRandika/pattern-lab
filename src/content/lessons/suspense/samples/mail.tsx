import { Suspense, use } from 'react'
import { getFolders, getMessage, getMessages } from './mail-data'

function Folders() {
  const folders = use(getFolders())
  return <ul aria-label="Folders">{folders.map((f) => <li key={f}>{f}</li>)}</ul>
}

function Messages({ folder }: { folder: string }) {
  const messages = use(getMessages(folder))
  return <ul aria-label="Messages">{messages.map((m) => <li key={m.id}>{m.subject}</li>)}</ul>
}

function Message({ id }: { id: number }) {
  const message = use(getMessage(id))
  return <article><h2>{message.subject}</h2><p>{message.body}</p></article>
}

export function Mailbox() {
  return (
    <div className="mailbox">
      <aside><Suspense fallback={<p role="status">Loading folders…</p>}><Folders /></Suspense></aside>
      <section><Suspense fallback={<p role="status">Loading messages…</p>}><Messages folder="Inbox" /></Suspense></section>
      <section><Suspense fallback={<p role="status">Loading the message…</p>}><Message id={1} /></Suspense></section>
    </div>
  )
}
