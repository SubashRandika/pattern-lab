import { useState } from 'react'
import { MoneyField } from './money-1'

export function TripPage() {
  const [hotel, setHotel] = useState(0)
  // MoneyField takes no ref, so this page looks for the input by itself.
  const goToHotel = () => document.querySelector<HTMLInputElement>('.money > label > input')?.focus()
  return (
    <>
      <MoneyField txt="Hotel" val={hotel} setVal={(event) => setHotel(Number(event.target.value))} err={hotel === 0} />
      <button onClick={goToHotel}>Go to the mistake</button>
    </>
  )
}
