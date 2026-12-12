import { useRef } from 'react'

export function Form({ send }: { send: (name: string, city: string) => void }) {
  const name = useRef<HTMLInputElement>(null)
  const city = useRef<HTMLInputElement>(null)
  return (
    <form onSubmit={(event) => { event.preventDefault(); send(name.current!.value, city.current!.value) }}>
      <label>Name <input ref={name} /></label>
      <label>City <input ref={city} /></label>
      <button>Send</button>
    </form>
  )
}
