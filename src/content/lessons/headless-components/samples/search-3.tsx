import { useState } from 'react'
import { find } from './cities'

// Written by the staff team in one afternoon. It looks exactly right.
export function StaffSearch() {
  const [text, setText] = useState('')
  const found = text === '' ? [] : find(text)
  return (
    <div className="staff-search">
      <input placeholder="City" value={text} onChange={(event) => setText(event.target.value)} />
      <div className="staff-results">
        {found.map((city) => <div key={city.code} onClick={() => setText(city.name)}>{city.code} {city.name}</div>)}
      </div>
    </div>
  )
}
