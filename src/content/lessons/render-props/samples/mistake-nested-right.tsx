import { loadOrders, loadPeople, loadUploads } from './api'
import { useList } from './use-list'

export function Summary() {
  const people = useList(loadPeople)
  const orders = useList(loadOrders)
  const uploads = useList(loadUploads)
  if (people.status !== 'ready' || orders.status !== 'ready' || uploads.status !== 'ready') return <p>Loading…</p>
  return <p>{people.items.length} people, {orders.items.length} orders, {uploads.items.length} uploads</p>
}
