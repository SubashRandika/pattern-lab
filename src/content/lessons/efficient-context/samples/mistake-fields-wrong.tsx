import { createContext, use, useState, type ReactNode } from 'react'

const NameContext = createContext<{ name: string; setName: (name: string) => void }>({ name: '', setName: () => {} })
const EmailContext = createContext<{ email: string; setEmail: (email: string) => void }>({ email: '', setEmail: () => {} })

function NameProvider({ children }: { children: ReactNode }) {
  const [name, setName] = useState('')
  return <NameContext value={{ name, setName }}>{children}</NameContext>
}

function EmailProvider({ children }: { children: ReactNode }) {
  const [email, setEmail] = useState('')
  return <EmailContext value={{ email, setEmail }}>{children}</EmailContext>
}

function Fields() {
  const { name, setName } = use(NameContext)
  const { email, setEmail } = use(EmailContext)
  return (
    <>
      <label>Name <input value={name} onChange={(event) => setName(event.target.value)} /></label>
      <label>Email <input value={email} onChange={(event) => setEmail(event.target.value)} /></label>
    </>
  )
}

export function ProfileForm() {
  return (
    <NameProvider>
      <EmailProvider>
        <form><Fields /></form>
      </EmailProvider>
    </NameProvider>
  )
}
