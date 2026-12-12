import { bookingFrom, type Booking } from './typed'

export function BookingForm({ book }: { book: (booking: Booking) => void }) {
  return (
    <form onSubmit={(event) => { event.preventDefault(); book(bookingFrom(event.currentTarget)) }}>
      <label>Name <input name="name" autoComplete="name" required /></label>
      <label>Guests <input name="guests" type="number" min={1} max={8} defaultValue={2} /></label>
      <label><input name="window" type="checkbox" /> By the window</label>
      <fieldset>
        <legend>Meal</legend>
        <label><input name="meal" type="radio" value="lunch" /> Lunch</label>
        <label><input name="meal" type="radio" value="dinner" defaultChecked /> Dinner</label>
      </fieldset>
      <button>Book</button>
    </form>
  )
}
