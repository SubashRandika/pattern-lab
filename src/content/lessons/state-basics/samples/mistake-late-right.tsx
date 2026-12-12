import { useState } from 'react'

export function Reserve({ ask }: { ask: () => Promise<void> }) {
  const [reserved, setReserved] = useState(0)

  const reserve = async () => {
    await ask()
    setReserved((latest) => latest + 1)
  }

  return <button onClick={reserve}>Reserved: {reserved}</button>
}
