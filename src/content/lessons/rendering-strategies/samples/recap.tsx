import { cookies } from 'next/headers'
import { getBookings, getNews } from './company'

// app/news/page.tsx: made at the build, and again after ten minutes
export const revalidate = 600

export async function NewsPage() {
  const news = await getNews()
  return news.map((line) => <p key={line}>{line}</p>)
}

// app/bookings/page.tsx: made for each visit, because it reads a cookie
export async function BookingsPage() {
  const session = (await cookies()).get('session')?.value
  const bookings = await getBookings(session)
  return bookings.map(({ id, trip }) => <p key={id}>{trip}</p>)
}
