type Props = { kind: string; full: number }

export function BinLevel({ kind, full }: Props) {
  return <meter aria-label={kind} max={100} value={full} />
}
