import { useEffect } from 'react'
import { useBook } from './book-provider'

export function DayCount() {
  const { copies, readAgain } = useBook()
  useEffect(() => readAgain('Monday')) // always up to date
  return <p>{copies.Monday?.appointments.length ?? 0} appointments</p>
}
