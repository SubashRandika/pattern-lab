import NextLink from 'next/link'
import { Button } from './recap'

// The whole app only ever uses these two.
export function Actions({ onSave }: { onSave: () => void }) {
  return (
    <>
      <Button as={NextLink} href="/concerts/12" tone="loud">Tickets</Button>
      <Button onClick={onSave}>Remember</Button>
    </>
  )
}
