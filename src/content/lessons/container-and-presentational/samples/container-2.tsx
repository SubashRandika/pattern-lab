// bin-list-container.tsx
import { BinList } from './bin-list-1'
import { useBins } from './use-bins'

/** Old pages import this name. New ones call `useBins`. */
export function BinListContainer() {
  return <BinList bins={useBins()} />
}
