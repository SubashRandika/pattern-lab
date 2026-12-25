'use client'
import { useEffect, useEffectEvent } from 'react'

export function Payment({ onPaid }: { onPaid: () => void }) {
  const paid = useEffectEvent(onPaid)
  useEffect(() => {
    function listen(event: MessageEvent) {
      if (event.data === 'paid') paid()
    }
    window.addEventListener('message', listen)
    return () => window.removeEventListener('message', listen)
  }, [])
  return <iframe src="https://bank.example/form" title="Payment" />
}
