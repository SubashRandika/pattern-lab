import { useImperativeHandle, useRef, useState, type Ref } from 'react'

type DaysHandle = { send: () => void }
type DaysProps = { ref?: Ref<DaysHandle>; onExtend: (days: number) => void }

function DaysField({ ref, onExtend }: DaysProps) {
  const [days, setDays] = useState(1)

  useImperativeHandle(ref, () => ({
    send: () => onExtend(days),
  }), [days, onExtend])

  return (
    <label>
      Days{' '}
      <input type="number" min={1} value={days}
        onChange={(event) => setDays(Number(event.target.value))} />
    </label>
  )
}

export function ExtendLocker() {
  const field = useRef<DaysHandle>(null)
  const [message, setMessage] = useState('')

  return (
    <>
      <DaysField ref={field}
        onExtend={(days) => setMessage(`Yours for ${days} more`)} />
      <button onClick={() => field.current?.send()}>Extend</button>
      <p role="status">{message}</p>
    </>
  )
}
