import { createContext, use, useState } from 'react'

const TimerContext = createContext({ minutes: 0, setMinutes: (_minutes: number) => {} })

function Add() {
  const { minutes, setMinutes } = use(TimerContext)
  return <button onClick={() => setMinutes(minutes + 5)}>5 minutes more</button>
}
const Left = () => <p>{use(TimerContext).minutes} minutes</p>

export function Timer() {
  const [minutes, setMinutes] = useState(10)
  return <TimerContext value={{ minutes, setMinutes }}><Add /><Left /></TimerContext>
}
