export type Visitor = {
  id: string
  name: string
  age: number
  heightCm: number
  allergies: string[]
  parkingSpace?: string
  tableFor?: number
  seasonPassUntil?: string
  // … and 33 more
}

/** For the children's menu. It was 14 until last week. */
export const isChild = (visitor: Visitor) => visitor.age < 10
