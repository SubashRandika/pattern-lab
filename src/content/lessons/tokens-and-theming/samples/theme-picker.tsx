import { useEffect, useState } from 'react'

const choices = { system: 'As the computer', light: 'Light', dark: 'Dark' }

export function ThemePicker() {
  const [choice, setChoice] = useState('system')

  useEffect(() => {
    document.documentElement.dataset.theme = choice
  }, [choice])

  return (
    <fieldset>
      <legend>Theme</legend>
      {Object.entries(choices).map(([name, label]) => (
        <label key={name}>
          <input type="radio" name="theme" checked={choice === name}
            onChange={() => setChoice(name)} /> {label}
        </label>
      ))}
    </fieldset>
  )
}
