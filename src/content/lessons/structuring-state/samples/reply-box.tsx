import { useState } from 'react'

type Reply = { to: string; text: string }

export function ReplyBox({ names }: { names: string[] }) {
  const [reply, setReply] = useState<Reply | null>(null)

  return (
    <>
      {names.map((name) => <button key={name} onClick={() => setReply({ to: name, text: '' })}>Reply to {name}</button>)}
      {reply && (
        <label>
          Replying to {reply.to}
          <input value={reply.text} onChange={(event) => setReply({ ...reply, text: event.target.value })} />
        </label>
      )}
      <button disabled={!reply} onClick={() => setReply(null)}>Cancel</button>
    </>
  )
}
