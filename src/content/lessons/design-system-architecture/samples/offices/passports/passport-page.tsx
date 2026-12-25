// offices/passports/passport-page.tsx
import { useState } from 'react'
import { DateField, Notice } from '../../system'

export function PassportPage() {
  const [day, setDay] = useState('')
  return (
    <form>
      <DateField label="Date of birth" value={day} onValueChange={setDay} />
      {day && <Notice>We have your date of birth.</Notice>}
    </form>
  )
}
