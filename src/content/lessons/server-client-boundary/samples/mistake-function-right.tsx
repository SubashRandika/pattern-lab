import { CopyButton } from './copy-button'

const euros = (cents: number) => `€${(cents / 100).toFixed(2)}`

export default function BedPrice() {
  return <CopyButton text={euros(2850)} />
}
