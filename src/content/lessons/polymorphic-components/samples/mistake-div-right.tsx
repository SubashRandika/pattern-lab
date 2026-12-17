import { Button } from './button'

export function Remember({ onSave }: { onSave: () => void }) {
  return <Button onClick={onSave}>Remember this concert</Button>
}
