import { useState } from 'react'
import { otherDeskBooks, type Day } from './appointments'
import { BookProvider, useBook } from './book-provider'
import { DayHeader, DayList } from './day-parts'

const days: Day[] = ['Monday', 'Tuesday']

function DayPage() {
  const [day, setDay] = useState<Day>('Monday')
  const [search, setSearch] = useState('')
  const { readAgain } = useBook()
  return (
    <div>
      {days.map((option) => <button key={option} type="button" aria-pressed={option === day} onClick={() => setDay(option)}>{option}</button>)}
      <DayHeader day={day} />
      <label>Find a pet <input value={search} onChange={(event) => setSearch(event.target.value)} /></label>
      <DayList day={day} search={search} />
      <button type="button" onClick={() => readAgain(day)}>Read again</button>
      <button type="button" onClick={() => otherDeskBooks(day, '11:30', 'Poppy')}>The other desk books Poppy</button>
    </div>
  )
}

export function PracticeBook() {
  return <BookProvider><DayPage /></BookProvider>
}
