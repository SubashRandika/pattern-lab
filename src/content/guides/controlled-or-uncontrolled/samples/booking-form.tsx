import type { FormEvent } from 'react'
import { PitchPicker } from './picker-own'

export function BookingForm({ book }: { book: (pitch: string) => void }) {
  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    book(String(new FormData(event.currentTarget).get('pitch')))
  }
  return (
    <form onSubmit={send}>
      <PitchPicker defaultValue="A1" />
      <button>Book</button>
    </form>
  )
}
