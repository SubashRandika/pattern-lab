import { Combobox, Input, List, Option } from './combobox'

const looks = '.size[data-active] { background: #1f5fd6; color: white; }'

export function Size({ text, onTextChange }: { text: string; onTextChange: (text: string) => void }) {
  return (
    <Combobox options={['Cabin', 'Large']} text={text} onTextChange={onTextChange}>
      <style>{looks}</style>
      <Input aria-label="Luggage" />
      <List aria-label="Sizes">
        <Option index={0} className="size">Cabin</Option>
        <Option index={1} className="size">Large</Option>
      </List>
    </Combobox>
  )
}
