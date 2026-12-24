import { useEffect, useRef } from 'react'
import { attachDatePicker } from './date-picker'

export function DateField() {
  const field = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const picker = attachDatePicker(field.current!)
    return () => picker.destroy()
  }, [])

  return <input ref={field} aria-label="Date of the walk" />
}
