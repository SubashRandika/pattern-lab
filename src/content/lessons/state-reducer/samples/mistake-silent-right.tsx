import { limitReducer } from './mistake-drop-right'
import { useToggle } from './typed-toggle'

export function TrialSwitch() {
  const { on, clicks, toggle } = useToggle(limitReducer)
  const finished = clicks >= 2
  return (
    <>
      <button aria-pressed={on} aria-disabled={finished} onClick={toggle}>Power</button>
      <p role="status">{finished && 'Your trial has ended.'}</p>
    </>
  )
}
