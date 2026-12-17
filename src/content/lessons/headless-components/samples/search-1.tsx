import { useState, type KeyboardEvent } from 'react'
import { find } from './cities'

/** From the company’s library: complete, and ready to use. */
export function CitySearch() {
  const [text, setText] = useState('')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const found = open ? find(text) : []

  function handleKey(event: KeyboardEvent) {
    if (event.key === 'ArrowDown' && found.length > 0) setActive((active + 1) % found.length)
    if (event.key === 'Enter' && found[active]) choose(found[active].name)
  }
  function choose(name: string) {
    setText(name)
    setOpen(false)
  }
  return (
    <div className="city-search">
      <div className="field">🔍 <input
        role="combobox" aria-label="Where to?" aria-expanded={open} aria-controls="cities" aria-activedescendant={`city-${active}`}
        value={text} onChange={(event) => { setText(event.target.value); setOpen(true); setActive(0) }} onKeyDown={handleKey}
      /></div>
      <ul id="cities" role="listbox" className="results">
        {found.map((city, i) => (
          <li key={city.code} id={`city-${i}`} role="option" aria-selected={i === active} className={i === active ? 'result blue' : 'result'} onClick={() => choose(city.name)}>
            <b>{city.name}</b> <i>{city.country}</i>
          </li>
        ))}
      </ul>
    </div>
  )
}
