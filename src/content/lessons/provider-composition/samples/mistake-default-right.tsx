// app/language.tsx
import { createContext, use } from 'react'

export const LanguageContext = createContext<'en' | 'de' | null>(null)

export function useLanguage() {
  const language = use(LanguageContext)
  if (!language) throw new Error('useLanguage needs a LanguageProvider')
  return language
}
