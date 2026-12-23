import { useImperativeHandle, useRef, useState, type Ref } from 'react'

type WallHandle = { show: (locker: number) => boolean }
type WallProps = { ref?: Ref<WallHandle>; lockers: number[] }

function LockerWall({ ref, lockers }: WallProps) {
  const items = useRef(new Map<number, HTMLElement>())

  useImperativeHandle(ref, () => ({
    show(locker) {
      const item = items.current.get(locker)
      item?.scrollIntoView({ block: 'center' })
      return item !== undefined
    },
  }), [])

  return (
    <ol style={{ height: 160, overflowY: 'auto' }}>
      {lockers.map((locker) => (
        <li key={locker} ref={(item) => {
          if (item) items.current.set(locker, item)
          return () => { items.current.delete(locker) }
        }}>
          Locker {locker}
        </li>
      ))}
    </ol>
  )
}

export function FindLocker({ lockers }: { lockers: number[] }) {
  const wall = useRef<WallHandle>(null)
  const [message, setMessage] = useState('')

  function find(form: FormData) {
    const number = Number(form.get('locker'))
    const found = wall.current?.show(number)
    setMessage(found ? '' : `There is no locker ${number} here.`)
  }

  return (
    <>
      <form action={find}>
        <label>Your locker <input name="locker" inputMode="numeric" /></label>
        <button>Show it</button>
      </form>
      <p role="alert">{message}</p>
      <LockerWall ref={wall} lockers={lockers} />
    </>
  )
}
