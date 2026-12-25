import { useEffect, useState } from 'react'

export function ThemePicker() {
  const [choice, setChoice] = useState('system')

  useEffect(() => {
    if (choice !== 'system') document.documentElement.dataset.theme = choice
  }, [choice])

  return (
    <>
      <button onClick={() => setChoice('system')}>As the computer</button>
      <button onClick={() => setChoice('light')}>Light</button>
      <button onClick={() => setChoice('dark')}>Dark</button>
    </>
  )
}
