export type Booking = { name: string; guests: number; window: boolean; meal: 'lunch' | 'dinner' }

/** Turns the texts of a form into a booking. */
export function bookingFrom(form: HTMLFormElement): Booking {
  const data = new FormData(form)
  return {
    name: String(data.get('name')).trim(),
    guests: Number(data.get('guests')),
    window: data.get('window') === 'on',
    meal: data.get('meal') === 'lunch' ? 'lunch' : 'dinner',
  }
}
