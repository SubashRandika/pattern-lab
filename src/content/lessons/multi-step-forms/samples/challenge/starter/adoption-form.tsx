import { useState } from 'react'

type Pet = { id: number; name: string }

// Every step stays on the page, hidden, so that its answers are kept.
export function AdoptionForm({ send }: { send: (application: object) => Promise<void> | void }) {
  const [step, setStep] = useState(0)
  const [home, setHome] = useState<'flat' | 'house' | ''>('')
  const [garden, setGarden] = useState(false)
  const [otherPets, setOtherPets] = useState(false)
  const [pets, setPets] = useState<Pet[]>([])
  const last = otherPets ? 3 : 2

  return (
    <form onSubmit={(e) => {
      e.preventDefault()
      send({ ...Object.fromEntries(new FormData(e.currentTarget)), home, garden, otherPets })
    }}>
      <div hidden={step !== 0}>
        <h2>About you</h2>
        <label>Your name <input name="name" required /></label>
        <label>Email <input name="email" type="email" required /></label>
        <button type="button" onClick={() => setStep(1)}>Next</button>
      </div>
      <div hidden={step !== 1}>
        <button type="button" onClick={() => setStep(0)}>Back</button>
        <h2>Your home</h2>
        <label><input type="radio" name="home" required onChange={() => setHome('flat')} /> A flat</label>
        <label><input type="radio" name="home" onChange={() => setHome('house')} /> A house</label>
        {home === 'house' && <label><input type="checkbox" onChange={(e) => setGarden(e.target.checked)} /> It has a garden</label>}
        {home === 'house' && garden && <label>Height of the fence in cm <input name="fence" type="number" required /></label>}
        <label><input type="checkbox" onChange={(e) => setOtherPets(e.target.checked)} /> I have other pets</label>
        <button type="button" onClick={() => setStep(2)}>Next</button>
      </div>
      {otherPets && (
        <div hidden={step !== 2}>
          <button type="button" onClick={() => setStep(1)}>Back</button>
          <h2>Your other pets</h2>
          {pets.map((pet, i) => (
            <p key={i}>
              <label>Name of pet {i + 1} <input name="pet" required /></label>
              <button type="button" onClick={() => setPets(pets.filter((p) => p.id !== pet.id))}>Remove pet {i + 1}</button>
            </p>
          ))}
          <button type="button" onClick={() => setPets([...pets, { id: Date.now(), name: '' }])}>Add a pet</button>
          <button type="button" onClick={() => setStep(3)}>Next</button>
        </div>
      )}
      <div hidden={step !== last}>
        <button type="button" onClick={() => setStep(last - 1)}>Back</button>
        <h2>Check and send</h2>
        <button type="button" onClick={() => setStep(0)}>Change your details</button>{' '}
        <button type="button" onClick={() => setStep(1)}>Change your home</button>
        <button>Send</button>
      </div>
    </form>
  )
}
