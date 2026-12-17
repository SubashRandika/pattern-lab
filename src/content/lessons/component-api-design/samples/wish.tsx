import { useRef, useState } from 'react'
import { MoneyField } from './money-field'

export function TripPage() {
  const [hotel, setHotel] = useState<number | null>(null)
  const [meals, setMeals] = useState<number | null>(null)
  const hotelField = useRef<HTMLInputElement>(null)
  return (
    <>
      <MoneyField label="Hotel" value={hotel} onValueChange={setHotel} currency="GBP" error={hotel === null ? 'Enter the amount on the bill.' : undefined} ref={hotelField} />
      <MoneyField label="Meals" value={meals} onValueChange={setMeals} name="meals" required />
      <button onClick={() => hotelField.current?.focus()}>Go to the mistake</button>
    </>
  )
}
