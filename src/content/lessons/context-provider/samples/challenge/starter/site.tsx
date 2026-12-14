import { useState, type ReactNode } from 'react'

export type Language = 'en' | 'de'

export const texts = {
  en: { title: 'Welcome', article: 'Fresh bread every morning.', footer: 'Open every day' },
  de: { title: 'Willkommen', article: 'Jeden Morgen frisches Brot.', footer: 'Jeden Tag geöffnet' },
}

export function LanguageProvider({ children }: { children: ReactNode }): ReactNode {
  throw new Error('Not written yet. Keep the chosen language here, and share it through context.')
}

export function LanguageSwitch({ language, choose }: { language: Language; choose: (language: Language) => void }) {
  return (
    <>
      <button onClick={() => choose('en')}>English</button>
      <button onClick={() => choose('de')}>Deutsch</button>
    </>
  )
}

export function Article({ language }: { language: Language }) {
  return <p>{texts[language].article}</p>
}

function Header({ language, choose }: { language: Language; choose: (language: Language) => void }) {
  return <header><h1>{texts[language].title}</h1><LanguageSwitch language={language} choose={choose} /></header>
}

function Footer({ language = 'en' }: { language?: Language }) {
  return <footer>{texts[language].footer}</footer>
}

function Preview({ language }: { language: Language }) {
  return <aside aria-label="Preview"><Article language={language === 'en' ? 'de' : 'en'} /></aside>
}

export function Site() {
  const [language, setLanguage] = useState<Language>('en')
  return (
    <>
      <Header language={language} choose={setLanguage} />
      <main><Article language={language} /></main>
      <Preview language={language} />
      <Footer />
    </>
  )
}
