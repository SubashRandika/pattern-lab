import { useEffect, useRef, useState, type ReactNode } from 'react'

type Pet = { id: number; name: string }
type Answers = { name: string; email: string; home: 'flat' | 'house' | ''; garden: boolean; fence: string; otherPets: boolean; pets: Pet[] }
type StepId = 'you' | 'home' | 'pets' | 'check'

const empty: Answers = { name: '', email: '', home: '', garden: false, fence: '', otherPets: false, pets: [] }
const titles: Record<StepId, string> = { you: 'About you', home: 'Your home', pets: 'Your other pets', check: 'Check and send' }
const stepsFor = (a: Answers): StepId[] => (a.otherPets ? ['you', 'home', 'pets', 'check'] : ['you', 'home', 'check'])
const asksGarden = (a: Answers) => a.home === 'house'
const asksFence = (a: Answers) => asksGarden(a) && a.garden

function whatApplies(a: Answers) {
  return {
    name: a.name, email: a.email, home: a.home,
    ...(asksGarden(a) && { garden: a.garden }),
    ...(asksFence(a) && { fence: Number(a.fence) }),
    otherPets: a.otherPets,
    ...(a.otherPets && { pets: a.pets.map((pet) => pet.name) }),
  }
}

type StepProps = { title: string; focus: boolean; onBack?: () => void; onNext: () => void; next: string; children: ReactNode }

/** A form of its own: the browser checks only this step, and Enter means Next. */
function StepForm({ title, focus, onBack, onNext, next, children }: StepProps) {
  const heading = useRef<HTMLHeadingElement>(null)
  const form = useRef<HTMLFormElement>(null)
  useEffect(() => {
    if (focus) heading.current?.focus()
  }, [focus])
  return (
    <form ref={form} onSubmit={(e) => e.preventDefault()}>
      {onBack && <button type="button" onClick={onBack}>Back</button>}
      <h2 tabIndex={-1} ref={heading}>{title}</h2>
      {children}
      <button type="button" onClick={() => { if (form.current?.reportValidity()) onNext() }}>{next}</button>
    </form>
  )
}

let lastId = 0

export function AdoptionForm({ send }: { send: (application: object) => Promise<void> | void }) {
  const [answers, setAnswers] = useState(empty)
  const [current, setCurrent] = useState<StepId>('you')
  const [seen, setSeen] = useState<StepId[]>(['you'])
  const [returning, setReturning] = useState(false)
  const steps = stepsFor(answers)
  const at = steps.indexOf(current)
  const set = (change: Partial<Answers>) => setAnswers((old) => ({ ...old, ...change }))
  const go = (step: StepId) => {
    setCurrent(step)
    setSeen((old) => [...new Set([...old, step])])
  }
  const next = () => {
    const ahead = steps.slice(at + 1)
    go(returning ? ahead.find((step) => !seen.includes(step)) ?? 'check' : ahead[0]!)
  }
  const change = (step: StepId) => {
    setReturning(true)
    go(step)
  }
  const { pets } = answers

  return (
    <StepForm key={current} title={titles[current]} focus={seen.length > 1} next={current === 'check' ? 'Send' : 'Next'}
      onBack={at > 0 ? () => go(steps[at - 1]!) : undefined}
      onNext={current === 'check' ? () => void send(whatApplies(answers)) : next}>
      {current === 'you' && (
        <>
          <label>Your name <input required value={answers.name} onChange={(e) => set({ name: e.target.value })} /></label>
          <label>Email <input type="email" required value={answers.email} onChange={(e) => set({ email: e.target.value })} /></label>
        </>
      )}
      {current === 'home' && (
        <>
          <label><input type="radio" name="home" required checked={answers.home === 'flat'} onChange={() => set({ home: 'flat' })} /> A flat</label>
          <label><input type="radio" name="home" checked={answers.home === 'house'} onChange={() => set({ home: 'house' })} /> A house</label>
          {asksGarden(answers) && <label><input type="checkbox" checked={answers.garden} onChange={(e) => set({ garden: e.target.checked })} /> It has a garden</label>}
          {asksFence(answers) && <label>Height of the fence in cm <input type="number" required value={answers.fence} onChange={(e) => set({ fence: e.target.value })} /></label>}
          <label><input type="checkbox" checked={answers.otherPets} onChange={(e) => set({ otherPets: e.target.checked })} /> I have other pets</label>
        </>
      )}
      {current === 'pets' && (
        <>
          {pets.map((pet, i) => (
            <p key={pet.id}>
              <label>Name of pet {i + 1} <input required value={pet.name} onChange={(e) => set({ pets: pets.map((p) => (p.id === pet.id ? { ...p, name: e.target.value } : p)) })} /></label>
              <button type="button" onClick={() => set({ pets: pets.filter((p) => p.id !== pet.id) })}>Remove pet {i + 1}</button>
            </p>
          ))}
          <button type="button" onClick={() => set({ pets: [...pets, { id: ++lastId, name: '' }] })}>Add a pet</button>
        </>
      )}
      {current === 'check' && (
        <>
          <ul>{Object.entries(whatApplies(answers)).map(([key, value]) => <li key={key}>{key}: {JSON.stringify(value)}</li>)}</ul>
          <button type="button" onClick={() => change('you')}>Change your details</button>{' '}
          <button type="button" onClick={() => change('home')}>Change your home</button>
        </>
      )}
    </StepForm>
  )
}
