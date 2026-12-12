import { useEffect, useState } from 'react'

export function Order({ send }: { send: () => void }) {
  const [ordered, setOrdered] = useState(() => sessionStorage.getItem('ordered') === 'yes')
  useEffect(() => {
    if (!ordered) return
    sessionStorage.setItem('ordered', 'yes')
    send()
  }, [ordered, send])
  return <button onClick={() => setOrdered(true)}>{ordered ? 'Ordered' : 'Order'}</button>
}
