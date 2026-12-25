'use client'
import { useEffect, useEffectEvent, useRef } from 'react'

const bank = 'https://bank.example'

export function PaymentFrame({ onPaid }: { onPaid: () => void }) {
  const frame = useRef<HTMLIFrameElement>(null)
  const paid = useEffectEvent(onPaid)

  useEffect(() => {
    function listen(event: MessageEvent) {
      if (event.origin !== bank) return
      if (event.source !== frame.current?.contentWindow) return
      if (event.data === 'paid') paid()
    }
    window.addEventListener('message', listen)
    return () => window.removeEventListener('message', listen)
  }, [])

  return <iframe ref={frame} src={`${bank}/form`} title="Payment" />
}
