import { toggleReducer, useToggle, type ToggleReducer } from './typed-toggle'

export function Switch({ save }: { save: (on: boolean) => void }) {
  const savingReducer: ToggleReducer = (state, action) => {
    const next = toggleReducer(state, action)
    save(next.on) // may run twice
    return next
  }
  const { on, toggle } = useToggle(savingReducer)
  return <button aria-pressed={on} onClick={toggle}>Power</button>
}
