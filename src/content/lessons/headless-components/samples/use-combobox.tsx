import { useId, useState } from 'react'
import { find } from './cities'

export function useCombobox(options: string[], onTextChange: (text: string) => void) {
  const id = useId()
  const [wanted, setWanted] = useState(false)
  const [place, setPlace] = useState(0)
  const count = options.length
  const open = wanted && count > 0
  const active = Math.min(place, count - 1)
  return {
    id, open, active,
    type: (text: string) => { onTextChange(text); setWanted(true); setPlace(0) },
    move: (step: number) => (open ? setPlace((active + step + count) % count) : setWanted(true)),
    choose: (index: number) => { onTextChange(options[index]!); setWanted(false) },
  }
}

export function CitySearch() {
  const [text, setText] = useState('')
  const found = find(text)
  const { id, open, active, type, move, choose } = useCombobox(found.map((city) => city.name), setText)
  return (
    <>
      <input
        aria-label="Where to?" value={text} onChange={(event) => type(event.target.value)}
        role="combobox" aria-expanded={open} aria-controls={open ? id : undefined} aria-activedescendant={open ? `${id}-${active}` : undefined}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown') move(1)
          if (event.key === 'ArrowUp') move(-1)
          if (event.key === 'Enter' && open) choose(active)
        }}
      />
      {open && (
        <ul id={id} role="listbox" aria-label="Cities">
          {found.map((city, i) => <li key={city.code} id={`${id}-${i}`} role="option" aria-selected={i === active} onClick={() => choose(i)}>{city.name}</li>)}
        </ul>
      )}
    </>
  )
}
