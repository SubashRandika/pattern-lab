import { useToggle, type ToggleReducer } from './typed-toggle'

const onlyOn: ToggleReducer = (state) => {
  return { ...state, on: true } // makes a new state
}

export function Switch() {
  const { on, toggle } = useToggle(onlyOn)
  return <button aria-pressed={on} onClick={toggle}>Power</button>
}
