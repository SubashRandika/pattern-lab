import { useState, useTransition } from 'react'
import { addToBasket } from './books'

export function AddToBasket({ id }: { id: string }) {
  const [inBasket, setInBasket] = useState(0)
  const [isPending, startTransition] = useTransition()

  function add() {
    startTransition(async () => {
      const count = await addToBasket(id)
      startTransition(() => setInBasket(count))
    })
  }

  return (
    <>
      <button onClick={add}>{isPending ? 'Adding…' : 'Add to basket'}</button>
      <p role="status">{inBasket > 0 ? `${inBasket} in your basket` : ''}</p>
    </>
  )
}
