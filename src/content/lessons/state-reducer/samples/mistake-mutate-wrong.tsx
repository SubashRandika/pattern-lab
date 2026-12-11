import { useToggle, type ToggleReducer } from './typed-toggle'

const onlyOn: ToggleReducer = (state) => {
  state.on = true // changes the state React is holding
  return state
}

export function Switch() {
  const { on, toggle } = useToggle(onlyOn)
  return <button aria-pressed={on} onClick={toggle}>Power</button>
}
