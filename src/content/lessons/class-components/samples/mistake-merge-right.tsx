import { useState } from 'react'

export function LessonForm() {
  const [name, setName] = useState('')
  const [day] = useState('Monday')
  return (
    <form>
      <input aria-label="Name" value={name}
        onChange={(event) => setName(event.target.value)} />
      <p>{name} skates on {day}</p>
    </form>
  )
}
