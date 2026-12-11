import { useState } from 'react'
import { useToggle } from './typed-toggle'

export function Switch() {
  const { on, toggle } = useToggle()
  const [message, setMessage] = useState('')

  function handleClick() {
    toggle()
    setMessage(on ? 'It is on' : 'It is off') // on has not changed yet
  }
  return <button aria-pressed={on} onClick={handleClick}>Power {message}</button>
}
