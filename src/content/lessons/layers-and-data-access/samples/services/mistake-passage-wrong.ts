// services/item-service.ts
import { claimItem, getItems } from '../data/items'

export const itemService = {
  getItems: () => getItems(),
  claimItem: (id: number) => claimItem(id),
}
