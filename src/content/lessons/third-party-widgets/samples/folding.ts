/** Stands in for a small library: a button that shows and hides a part. */
export function makeFolding(button: HTMLElement, part: HTMLElement) {
  const toggle = () => { part.hidden = !part.hidden }
  part.hidden = true
  button.addEventListener('click', toggle)
  return { destroy: () => button.removeEventListener('click', toggle) }
}
