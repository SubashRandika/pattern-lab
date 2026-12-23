import { useImperativeHandle, useRef, useState, type Ref } from 'react'

type PinHandle = { clear: () => void }
type PinProps = { ref?: Ref<PinHandle>; onSend: (pin: string) => void }

function PinField({ ref, onSend }: PinProps) {
  const [pin, setPin] = useState('')
  const box = useRef<HTMLInputElement>(null)

  useImperativeHandle(ref, () => ({
    clear() {
      setPin('')
      box.current?.focus()
    },
  }), [])

  return (
    <>
      <input ref={box} aria-label="PIN" value={pin}
        onChange={(event) => setPin(event.target.value)} />
      <button onClick={() => onSend(pin)}>Open</button>
    </>
  )
}

export function StaffDoor() {
  const field = useRef<PinHandle>(null)
  const [wrong, setWrong] = useState(false)

  function send(pin: string) {
    setWrong(pin !== '1936')
    if (pin !== '1936') field.current?.clear()
  }

  return (
    <>
      <PinField ref={field} onSend={send} />
      {wrong && <p role="alert">Wrong PIN</p>}
    </>
  )
}
