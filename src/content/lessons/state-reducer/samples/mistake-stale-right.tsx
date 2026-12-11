import { useToggle } from './typed-toggle'

export function Switch() {
  const { on, toggle } = useToggle()
  const message = on ? 'It is on' : 'It is off' // worked out from the new state
  return <button aria-pressed={on} onClick={toggle}>Power {message}</button>
}
