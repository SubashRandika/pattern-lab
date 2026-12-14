import { createContext, use, useState, type ReactNode } from 'react'

export type Language = 'en' | 'de'

export const texts = {
  en: { title: 'Welcome', article: 'Fresh bread every morning.', footer: 'Open every day' },
  de: { title: 'Willkommen', article: 'Jeden Morgen frisches Brot.', footer: 'Jeden Tag geöffnet' },
}

const LanguageContext = createContext<Language | null>(null)

function useLanguage() {
  const language = use(LanguageContext)
  if (!language) throw new Error('Articles need a <LanguageProvider> above them.')
  return language
}
const ChooseContext = createContext<((language: Language) => void) | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en')
  return (
    <LanguageContext value={language}>
      <ChooseContext value={setLanguage}>{children}</ChooseContext>
    </LanguageContext>
  )
}

export function LanguageSwitch() {
  const language = use(LanguageContext)
  const choose = use(ChooseContext)
  if (!choose) throw new Error('LanguageSwitch needs a <LanguageProvider> above it.')
  return (
    <>
      <button aria-pressed={language === 'en'} onClick={() => choose('en')}>English</button>
      <button aria-pressed={language === 'de'} onClick={() => choose('de')}>Deutsch</button>
    </>
  )
}

export function Article() {
  return <p>{texts[useLanguage()].article}</p>
}

function Header() {
  return <header><h1>{texts[useLanguage()].title}</h1><LanguageSwitch /></header>
}

function Footer() {
  return <footer>{texts[useLanguage()].footer}</footer>
}

function Preview() {
  const language = useLanguage()
  return (
    <aside aria-label="Preview">
      <LanguageContext value={language === 'en' ? 'de' : 'en'}>
        <Article />
      </LanguageContext>
    </aside>
  )
}

export function Site() {
  return (
    <LanguageProvider>
      <Header />
      <main><Article /></main>
      <Preview />
      <Footer />
    </LanguageProvider>
  )
}
