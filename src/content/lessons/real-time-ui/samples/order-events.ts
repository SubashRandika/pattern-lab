import type { Kitchen } from './kitchen'

export const kitchen: Kitchen = {
  async loadOrders() {
    const answer = await fetch('/api/orders')
    if (!answer.ok) throw new Error(`No orders: ${answer.status}`)
    return answer.json()
  },

  listen({ onOpen, onMessage, onClose }) {
    const source = new EventSource('/api/orders/live')
    source.onopen = () => onOpen?.()
    source.onmessage = (event) => onMessage(JSON.parse(event.data))
    source.onerror = () => onClose?.()
    return () => source.close()
  },
}
