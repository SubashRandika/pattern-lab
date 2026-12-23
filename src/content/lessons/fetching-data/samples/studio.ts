// Stands for the studio's database. Every question takes a moment.
const moment = () => new Promise((resolve) => setTimeout(resolve, 30))

export type Member = { id: string; name: string; shelf: number; discount: number }
export type Course = { id: string; title: string; price: number }

const members: Member[] = [
  { id: 'm1', name: 'Ines', shelf: 14, discount: 10 },
  { id: 'm2', name: 'Kofi', shelf: 3, discount: 0 },
]

export const db = {
  async member(id: string) {
    await moment()
    const member = members.find((one) => one.id === id)
    if (!member) throw new Error(`No member ${id}`)
    return member
  },
  async courses(): Promise<Course[]> {
    await moment()
    return [
      { id: 'c1', title: 'Throwing bowls', price: 90 },
      { id: 'c2', title: 'Glazing', price: 60 },
    ]
  },
  async firings() {
    await moment()
    return ['Tuesday', 'Friday']
  },
}
