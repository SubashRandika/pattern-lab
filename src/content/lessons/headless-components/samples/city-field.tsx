import { useState } from 'react'
import { find, type City } from './cities'
import { Combobox, Input, List, Option } from './combobox'

/** The one city field of this product. Pages use this, and never the parts. */
export function CityField({ label, text, onTextChange, showCode = false }: { label: string; text: string; onTextChange: (text: string) => void; showCode?: boolean }) {
  const found = find(text)
  const describe = (city: City) => (showCode ? city.code : city.country)
  return (
    <Combobox options={found.map((city) => city.name)} text={text} onTextChange={onTextChange}>
      <label className="label">{label} <Input className="field" /></label>
      <List className="results" aria-label="Cities">
        {found.map((city, i) => <Option key={city.code} index={i} className="result">{city.name} <small>{describe(city)}</small></Option>)}
      </List>
    </Combobox>
  )
}

export function TripPage() {
  const [from, setFrom] = useState('Oslo')
  const [to, setTo] = useState('')
  return (
    <form>
      <CityField label="From" text={from} onTextChange={setFrom} />
      <CityField label="To" text={to} onTextChange={setTo} />
    </form>
  )
}
