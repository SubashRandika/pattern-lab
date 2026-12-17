import { Button } from './button'

export function Remember({ onSave }: { onSave: () => void }) {
  return <Button as="div" onClick={onSave}>Remember this concert</Button>
}
