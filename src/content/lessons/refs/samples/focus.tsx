import { useRef } from 'react'

export function Search() {
  const field = useRef<HTMLInputElement>(null)

  return (
    <>
      <input ref={field} aria-label="Search" />
      <button onClick={() => field.current?.focus()}>Go to the search field</button>
    </>
  )
}
