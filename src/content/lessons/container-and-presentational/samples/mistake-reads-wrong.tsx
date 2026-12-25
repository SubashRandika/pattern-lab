import { useBins } from './use-bins'

export function BinLevel({ kind }: { kind: string }) {
  const bin = useBins().find((bin) => bin.kind === kind)
  if (!bin) return null
  return <meter aria-label={kind} max={100} value={bin.full} />
}
