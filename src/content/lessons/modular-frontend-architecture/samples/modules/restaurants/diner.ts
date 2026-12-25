/** Somebody at a table. */
export type Diner = { id: string; age: number; allergies: string[] }

/** The children's menu is for guests under 10. */
export const getsChildrensMenu = (diner: Diner) => diner.age < 10

export const diners: Diner[] = [{ id: 'v1', age: 12, allergies: ['nuts'] }]
