import { loadOrders, loadPeople, loadUploads } from './api'
import { DataList } from './data-list'

export function Summary() {
  return (
    <DataList load={loadPeople}>
      {(people) => (
        <DataList load={loadOrders}>
          {(orders) => (
            <DataList load={loadUploads}>
              {(uploads) => <p>{people.length} people, {orders.length} orders, {uploads.length} uploads</p>}
            </DataList>
          )}
        </DataList>
      )}
    </DataList>
  )
}
