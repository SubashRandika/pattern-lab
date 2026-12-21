import { cancelAppointment, type Appointment } from './appointments'
import { useBook, useDay } from './book-provider'

export function CancelButton({ appointment }: { appointment: Appointment }) {
  const { readAgain } = useBook()
  const copy = useDay(appointment.day)

  async function cancel() {
    readAgain(appointment.day)
    await cancelAppointment(appointment.id)
  }

  return <button disabled={!copy} onClick={cancel}>Cancel {appointment.pet}</button>
}
