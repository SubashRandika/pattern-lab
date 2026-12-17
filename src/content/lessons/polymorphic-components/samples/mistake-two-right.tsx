import { Button, ButtonLink } from './look'

export function Actions({ onSave }: { onSave: () => void }) {
  return (
    <>
      <ButtonLink href="/concerts/12" tone="loud">Tickets</ButtonLink>
      <Button onClick={onSave}>Remember</Button>
    </>
  )
}
