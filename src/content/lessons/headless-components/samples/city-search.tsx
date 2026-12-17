import { useState } from 'react'
import { find } from './cities'
import { Combobox, Input, List, Option } from './combobox'

const looks = `
  .cities { list-style: none; padding: 8px; border: 2px solid; max-width: 320px; }
  .cities li { padding: 8px; }
  .cities li[data-active] { background: #1f5fd6; color: white; }
`

export function CitySearch() {
  const [text, setText] = useState('')
  const found = find(text)
  return (
    <Combobox options={found.map((city) => city.name)} text={text} onTextChange={setText}>
      <style>{looks}</style>
      <label>Where to? <Input /></label>
      <List className="cities" aria-label="Cities">
        {found.map((city, i) => <Option key={city.code} index={i}><b>{city.name}</b>, {city.country}</Option>)}
      </List>
    </Combobox>
  )
}
