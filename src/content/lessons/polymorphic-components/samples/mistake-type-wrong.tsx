import type { ElementType, ReactNode } from 'react'

type ButtonProps = { as?: ElementType; type?: 'loud' | 'quiet'; onClick?: () => void; children: ReactNode }

function Button({ as: Tag = 'button', type = 'quiet', ...rest }: ButtonProps) {
  return <Tag className={`button ${type}`} {...rest} />
}

export function Order({ onSend, onHelp }: { onSend: () => void; onHelp: () => void }) {
  return (
    <form onSubmit={(event) => { event.preventDefault(); onSend() }}>
      <Button onClick={onHelp}>Which seat is best?</Button>
      <Button type="loud">Pay</Button>
    </form>
  )
}
