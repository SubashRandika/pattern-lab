import { useState } from 'react'

export type CardReader = { pay: (cents: number) => Promise<boolean> }
type Props = { cents: number; reader: CardReader }

export function PayButton({ cents, reader }: Props) {
  const [result, setResult] = useState('')

  async function pay() {
    const paid = await reader.pay(cents)
    setResult(paid ? 'Paid' : 'The card was refused')
  }
  return (
    <>
      <button onClick={pay}>Pay by card</button>
      <p role="status">{result}</p>
    </>
  )
}
