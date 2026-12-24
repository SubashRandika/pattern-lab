// app/booking/layout.tsx
import type { ReactNode } from 'react'
import { BookingProvider } from './booking'

export default function BookingLayout({ children }: { children: ReactNode }) {
  return <BookingProvider>{children}</BookingProvider>
}
