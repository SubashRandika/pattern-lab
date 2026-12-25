import type { ComponentType, Dispatch } from 'react'

type PanelState = {
  air: number
  roofOpen: boolean
  user: { name: string; pin: string }
}
type TileProps = { air: number; openRoof: () => void }
type Props = {
  Tile: ComponentType<TileProps>
  state: PanelState
  setState: Dispatch<PanelState>
}

export function TilePlace({ Tile, state, setState }: Props) {
  const openRoof = () => setState({ ...state, roofOpen: true })
  return <Tile air={state.air} openRoof={openRoof} />
}
