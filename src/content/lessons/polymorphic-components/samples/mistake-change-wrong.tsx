import { useState } from 'react'
import { Stack } from './stack'

export function Message() {
  const [urgent, setUrgent] = useState(false)
  return (
    <Stack as={urgent ? 'section' : 'div'} aria-label={urgent ? 'Urgent message' : undefined}>
      <label><input type="checkbox" checked={urgent} onChange={() => setUrgent(!urgent)} /> Urgent</label>
      <textarea aria-label="Message to the box office" />
    </Stack>
  )
}
