type Props = { name: string; address: string }

export function UnknownTile({ name, address }: Props) {
  return (
    <iframe title={`Tile of ${name}`} src={address} sandbox="allow-scripts" />
  )
}
