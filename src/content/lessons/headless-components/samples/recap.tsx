import { useState, type ComponentProps } from 'react'
import { Combobox, Input, List, useCombobox } from './combobox'

/** A part: what it is, what it does, and what is so. */
export function Option({ index, ...rest }: ComponentProps<'li'> & { index: number }) {
  const { id, active, choose } = useCombobox()
  return <li {...rest} id={`${id}-${index}`} role="option" aria-selected={index === active} onClick={() => choose(index)} />
}

/** A page: looks and words. */
export function App() {
  const [text, setText] = useState('')
  return (
    <Combobox options={['Lisbon', 'London']} text={text} onTextChange={setText}>
      <Input aria-label="Where to?" className="field" />
      <List aria-label="Cities" className="cities">
        <Option index={0} className="city">Lisbon, by the sea</Option>
        <Option index={1} className="city">London, by the river</Option>
      </List>
    </Combobox>
  )
}
