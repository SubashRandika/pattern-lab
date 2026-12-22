import { asksFence, asksGarden, whatApplies, type Answers, type Pet, type StepId } from './rescue'

type Part = { answers: Answers; set: (change: Partial<Answers>) => void }

export function YouFields({ answers, set }: Part) {
  return (
    <>
      <label>Your name <input required value={answers.name} onChange={(e) => set({ name: e.target.value })} /></label>
      <label>Email <input type="email" required value={answers.email} onChange={(e) => set({ email: e.target.value })} /></label>
    </>
  )
}

export function HomeFields({ answers, set }: Part) {
  return (
    <>
      <fieldset>
        <legend>You live in</legend>
        <label><input type="radio" name="home" required checked={answers.home === 'flat'} onChange={() => set({ home: 'flat' })} /> A flat</label>
        <label><input type="radio" name="home" checked={answers.home === 'house'} onChange={() => set({ home: 'house' })} /> A house</label>
      </fieldset>
      {asksGarden(answers) && (
        <label><input type="checkbox" checked={answers.garden} onChange={(e) => set({ garden: e.target.checked })} /> It has a garden</label>
      )}
      {asksFence(answers) && (
        <label>Height of the fence in cm <input type="number" required min={50} value={answers.fence} onChange={(e) => set({ fence: e.target.value })} /></label>
      )}
      <label><input type="checkbox" checked={answers.otherPets} onChange={(e) => set({ otherPets: e.target.checked })} /> I have other pets</label>
    </>
  )
}

let lastId = 0

export function PetFields({ answers, set }: Part) {
  const { pets } = answers
  const change = (id: number, next: Partial<Pet>) => set({ pets: pets.map((p) => (p.id === id ? { ...p, ...next } : p)) })
  return (
    <>
      {pets.map((pet, i) => (
        <fieldset key={pet.id}>
          <legend>Pet {i + 1}</legend>
          <label>Kind of pet {i + 1} <select value={pet.kind} onChange={(e) => change(pet.id, { kind: e.target.value as Pet['kind'] })}>
            <option>Dog</option><option>Cat</option><option>Other</option>
          </select></label>
          <label>Name of pet {i + 1} <input required value={pet.name} onChange={(e) => change(pet.id, { name: e.target.value })} /></label>
          <button type="button" onClick={() => set({ pets: pets.filter((p) => p.id !== pet.id) })}>Remove pet {i + 1}</button>
        </fieldset>
      ))}
      <button type="button" onClick={() => set({ pets: [...pets, { id: ++lastId, kind: 'Dog', name: '' }] })}>Add a pet</button>
    </>
  )
}

export function CheckAnswers({ answers, change }: { answers: Answers; change: (step: StepId) => void }) {
  const lines = Object.entries(whatApplies(answers)).map(([key, value]) => `${key}: ${JSON.stringify(value)}`)
  return (
    <>
      <ul>{lines.map((line) => <li key={line}>{line}</li>)}</ul>
      <button type="button" onClick={() => change('you')}>Change your details</button>{' '}
      <button type="button" onClick={() => change('home')}>Change your home</button>
    </>
  )
}
