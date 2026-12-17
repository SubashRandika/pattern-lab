import { useState } from 'react'
import { find } from './cities'
import { Combobox, Input, List, Option } from './combobox'

export function StaffSearch() {
  const [text, setText] = useState('')
  const found = find(text)
  return (
    <Combobox options={found.map((city) => city.name)} text={text} onTextChange={setText}>
      <List className="staff-results" aria-label="Destinations">
        {found.map((city, i) => <Option key={city.code} index={i} className="staff-row">{city.code} {city.name}</Option>)}
      </List>
      <Input aria-label="Destination" className="staff-field" />
    </Combobox>
  )
}
