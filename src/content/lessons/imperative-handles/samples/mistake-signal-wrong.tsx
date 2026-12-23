import { useEffect, useRef, useState } from 'react'

type PinProps = { wrong: boolean; onSend: (pin: string) => void }

function PinField({ wrong, onSend }: PinProps) {
  const [pin, setPin] = useState('')
  const box = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!wrong) return
    setPin('')
    box.current?.focus()
  }, [wrong])

  return (
    <>
      <input ref={box} aria-label="PIN" value={pin}
        onChange={(event) => setPin(event.target.value)} />
      <button onClick={() => onSend(pin)}>Open</button>
    </>
  )
}

export function StaffDoor() {
  const [wrong, setWrong] = useState(false)

  return (
    <>
      <PinField wrong={wrong} onSend={(pin) => setWrong(pin !== '1936')} />
      {wrong && <p role="alert">Wrong PIN</p>}
    </>
  )
}
