import { useState } from 'react'

export function Order({ send }: { send: () => void }) {
  const [ordered, setOrdered] = useState(() => sessionStorage.getItem('ordered') === 'yes')
  const order = () => {
    sessionStorage.setItem('ordered', 'yes')
    setOrdered(true)
    send()
  }
  return <button onClick={order} disabled={ordered}>{ordered ? 'Ordered' : 'Order'}</button>
}
