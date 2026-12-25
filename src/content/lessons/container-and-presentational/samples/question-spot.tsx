import { getBins } from './bins'

type Props = { kind: string; limit: number; onCall: () => void }

/** Only shows. All it needs comes from its props. */
export function FullWarning({ kind, limit, onCall }: Props) {
  const bin = getBins().find((bin) => bin.kind === kind)
  if (!bin || bin.full < limit) return null
  return <button onClick={onCall}>{kind} is full. Call the driver</button>
}
