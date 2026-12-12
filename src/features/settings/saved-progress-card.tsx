import { Region } from '@/components/ui/display'
import { TransferProgress } from './transfer-progress'

export function SavedProgressCard() {
  return <Region><h2 className="mb-1 text-xl">Saved progress</h2><TransferProgress /></Region>
}
