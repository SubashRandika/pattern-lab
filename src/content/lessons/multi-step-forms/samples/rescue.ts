export type Pet = { id: number; kind: 'Dog' | 'Cat' | 'Other'; name: string }
export type Answers = {
  name: string
  email: string
  home: 'flat' | 'house' | ''
  garden: boolean
  fence: string
  otherPets: boolean
  pets: Pet[]
}
export type StepId = 'you' | 'home' | 'pets' | 'check'

export const empty: Answers = { name: '', email: '', home: '', garden: false, fence: '', otherPets: false, pets: [] }

export const titles: Record<StepId, string> = { you: 'About you', home: 'Your home', pets: 'Your other pets', check: 'Check and send' }

/** The steps that these answers need. */
export function stepsFor(answers: Answers): StepId[] {
  return answers.otherPets ? ['you', 'home', 'pets', 'check'] : ['you', 'home', 'check']
}

/** The same rules decide what is asked, what is shown on the check, and what is sent. */
export const asksGarden = (answers: Answers) => answers.home === 'house'
export const asksFence = (answers: Answers) => asksGarden(answers) && answers.garden

export function whatApplies(answers: Answers) {
  const { name, email, home, garden, fence, otherPets, pets } = answers
  return {
    name, email, home,
    ...(asksGarden(answers) && { garden }),
    ...(asksFence(answers) && { fence: Number(fence) }),
    otherPets,
    ...(otherPets && { pets: pets.map(({ kind, name }) => ({ kind, name })) }),
  }
}
export type Application = ReturnType<typeof whatApplies>

/** A pretend inbox at the rescue. It takes any JSON. `wait` is how long sending takes, in milliseconds. */
export const inbox = {
  wait: 400,
  received: [] as object[],
  send(application: object) {
    return new Promise<void>((resolve) => setTimeout(() => {
      inbox.received.push(application)
      resolve()
    }, inbox.wait))
  },
}
