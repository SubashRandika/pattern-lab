/** Stands in for an older library: it puts a frame around the field. */
export function attachDatePicker(field: HTMLInputElement) {
  const frame = document.createElement('span')
  field.replaceWith(frame)
  frame.append(field, ' 📅')
  return { destroy() {} }
}
