import { Button } from './button'

export function Order({ onSend, onHelp }: { onSend: () => void; onHelp: () => void }) {
  return (
    <form onSubmit={(event) => { event.preventDefault(); onSend() }}>
      <Button type="button" onClick={onHelp}>Which seat is best?</Button>
      <Button type="submit" tone="loud">Pay</Button>
    </form>
  )
}
