import { useEffect, useState } from 'react'

export type Rink = {
  /** Tells how many pairs are left, now and after each change. Returns a function that ends it. */
  watch: (size: number, tell: (left: number) => void) => () => void
  /** Is done when the rink has kept a pair of this size. */
  reserve: (size: number) => Promise<void>
}
export type TicketProps = { rink: Rink; size: number }

function OneTicket({ rink, size }: TicketProps) {
  const [left, setLeft] = useState(0)
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => rink.watch(size, setLeft), [rink, size])

  async function reserve() {
    await rink.reserve(size)
    setMessage(`Size ${size} is reserved`)
  }

  return (
    <section>
      <p>{left} pairs left</p>
      <label>
        Name <input value={name} onChange={(event) => setName(event.target.value)} />
      </label>
      <button onClick={() => setName('')}>Clear the name</button>
      <button onClick={reserve}>Reserve</button>
      <p role="status">{message}</p>
    </section>
  )
}

export function Ticket(props: TicketProps) {
  return <OneTicket key={props.size} {...props} />
}
