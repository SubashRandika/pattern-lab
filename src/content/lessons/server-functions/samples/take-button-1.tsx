'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'

export function TakeButton({ id, title }: { id: string; title: string }) {
  const [answer, setAnswer] = useState('')
  const router = useRouter()

  async function take() {
    setAnswer('Saving…')
    const response = await fetch('/api/take-shift', {
      method: 'POST',
      body: JSON.stringify({ shift: id }),
    })
    const { text } = await response.json()
    setAnswer(text)
    router.refresh()
  }

  return (
    <>
      <button onClick={take}>Take {title}</button>
      <p role="status">{answer}</p>
    </>
  )
}
