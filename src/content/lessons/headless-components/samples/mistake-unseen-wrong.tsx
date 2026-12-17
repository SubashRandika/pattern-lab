import { Combobox, Input, List, Option } from './combobox'

export function Size({ text, onTextChange }: { text: string; onTextChange: (text: string) => void }) {
  return (
    <Combobox options={['Cabin', 'Large']} text={text} onTextChange={onTextChange}>
      <Input aria-label="Luggage" />
      <List aria-label="Sizes">
        <Option index={0} className="size">Cabin</Option>
        <Option index={1} className="size">Large</Option>
      </List>
    </Combobox>
  )
}
