import { useState } from 'react'

type Mail = { id: number; subject: string; open?: boolean }

export function Inbox({ load }: { load: () => Promise<Mail[]> }) {
  const [mails, setMails] = useState<Mail[]>([])

  const refresh = async () => setMails(await load())
  const toggle = (id: number) => setMails(mails.map((m) => (m.id === id ? { ...m, open: !m.open } : m)))

  return (
    <>
      <button onClick={refresh}>Refresh</button>
      {mails.map((m) => (
        <article key={m.id}>
          <button aria-expanded={!!m.open} onClick={() => toggle(m.id)}>{m.subject}</button>
          {m.open && <p>The text of the mail</p>}
        </article>
      ))}
    </>
  )
}
