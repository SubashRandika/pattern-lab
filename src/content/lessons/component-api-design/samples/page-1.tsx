import { useState } from 'react'
import { MoneyField } from './money-1'

export function TripPage() {
  const [hotel, setHotel] = useState(0)
  return <MoneyField txt="Hotel" val={hotel} setVal={(event) => setHotel(Number(event.target.value))} isReq />
}
