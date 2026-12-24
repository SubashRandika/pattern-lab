// components/claim-message.ts
import { claimItem } from '../data/items'

export async function claimMessage(id: number) {
  try {
    const result = await claimItem(id)
    return result === 'claimed' ? 'It is yours.' : 'Someone was faster.'
  } catch {
    return 'Please try again.'
  }
}
