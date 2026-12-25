import { useBins } from './use-bins'

export function EntranceSign() {
  const open = useBins().filter((bin) => bin.full < 90)
  return <p>You can bring: {open.map((bin) => bin.kind).join(', ')}</p>
}
