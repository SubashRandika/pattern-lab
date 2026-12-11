import { limitReducer } from './mistake-drop-right'
import { useToggle } from './typed-toggle'

export function TrialSwitch() {
  const { on, toggle } = useToggle(limitReducer)
  return <button aria-pressed={on} onClick={toggle}>Power</button> // the third click does nothing
}
