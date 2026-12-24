// app/notices.tsx
'use client'
import { createContext, use, useState, type ReactNode } from 'react'
import { LanguageContext } from './language'

const texts = {
  en: { booked: 'Your lesson is booked.' },
  de: { booked: 'Deine Fahrstunde ist gebucht.' },
}
type Notice = keyof typeof texts.en
export const NotifyContext = createContext<(notice: Notice) => void>(() => {})

export function NoticeProvider({ children }: { children: ReactNode }) {
  const [notice, setNotice] = useState<Notice | null>(null)
  const language = use(LanguageContext)
  return (
    <NotifyContext value={setNotice}>
      {children}
      <p role="status">{notice && texts[language][notice]}</p>
    </NotifyContext>
  )
}
