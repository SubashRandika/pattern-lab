import type { DayProps, Part } from '../contract'

// This team works without React. The page cannot tell.
export const mount: Part<DayProps>['mount'] = (element, props) => {
  let { guest, onBooked } = props
  const button = document.createElement('button')
  const show = () => { button.textContent = `Harbour tour for ${guest}` }
  button.onclick = () => onBooked('Harbour tour at 10:00')
  element.append(button)
  show()
  return {
    update(next) { ({ guest, onBooked } = next); show() },
    unmount() { button.remove() },
  }
}
