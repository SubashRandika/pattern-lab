import { createContext, use, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { loadDay, type Appointment, type Day } from './appointments'

/** What the server said, and when. */
type Copy = { appointments: Appointment[]; readAt: number }
type Book = { copies: Partial<Record<Day, Copy>>; want: (day: Day) => void; readAgain: (day: Day) => void }

const BookContext = createContext<Book | null>(null)

/** Keeps one copy of each day for the whole page. A copy is fresh for `freshFor` milliseconds. */
export function BookProvider({ freshFor = 30_000, children }: { freshFor?: number; children: ReactNode }) {
  const [copies, setCopies] = useState<Book['copies']>({})
  const requests = useRef(new Map<Day, { promise: Promise<Appointment[]>; at: number }>())

  const readAgain = useCallback((day: Day) => {
    const request = { promise: loadDay(day), at: Date.now() }
    requests.current.set(day, request)
    void request.promise.then((appointments) => {
      if (requests.current.get(day) !== request) return // a newer request has started
      setCopies((all) => ({ ...all, [day]: { appointments, readAt: request.at } }))
    })
  }, [])

  const want = useCallback((day: Day) => {
    const last = requests.current.get(day)
    if (!last || Date.now() - last.at > freshFor) readAgain(day)
  }, [freshFor, readAgain])

  return <BookContext value={{ copies, want, readAgain }}>{children}</BookContext>
}

export function useBook() {
  const book = use(BookContext)
  if (!book) throw new Error('useBook must be inside BookProvider')
  return book
}

/** The shared copy of a day, or undefined while the first one is on its way. */
export function useDay(day: Day): Copy | undefined {
  const { copies, want } = useBook()
  useEffect(() => want(day), [want, day])
  return copies[day]
}
