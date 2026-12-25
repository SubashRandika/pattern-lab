import type { ComponentType, Dispatch } from 'react'

type PanelState = {
  air: number
  roofOpen: boolean
  user: { name: string; pin: string }
}
type TileProps = { state: PanelState; setState: Dispatch<PanelState> }
type Props = TileProps & { Tile: ComponentType<TileProps> }

export function TilePlace({ Tile, state, setState }: Props) {
  return <Tile state={state} setState={setState} />
}
