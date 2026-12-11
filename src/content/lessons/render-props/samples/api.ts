export type Person = { id: number; name: string }
export type Order = { id: number; total: number }
export type Upload = { id: number; file: string }

export const loadPeople = async (): Promise<Person[]> => [{ id: 1, name: 'Ada' }, { id: 2, name: 'Grace' }]
export const loadOrders = async (): Promise<Order[]> => [{ id: 7, total: 20 }]
export const loadUploads = async (): Promise<Upload[]> => [{ id: 3, file: 'report.pdf' }]
