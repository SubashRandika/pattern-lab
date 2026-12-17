import { Combobox, Input } from './combobox'

export function Search({ text, onTextChange }: { text: string; onTextChange: (text: string) => void }) {
  return <Combobox options={[]} text={text} onTextChange={onTextChange}><span aria-hidden>🔍</span> <Input aria-label="Where to?" /></Combobox>
}
