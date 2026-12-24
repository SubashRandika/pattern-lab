// app/language.tsx
import { createContext, use } from 'react'

export const LanguageContext = createContext<'en' | 'de'>('en')

export function useLanguage() {
  return use(LanguageContext)
}
