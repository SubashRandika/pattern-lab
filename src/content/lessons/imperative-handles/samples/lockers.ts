// Stands for the lockers of the station, and the codes that open them.
const codes: Record<number, string> = { 12: '4071', 14: '2580', 17: '1936' }

export const lockers = [12, 14, 17]
export const opens = (locker: number, code: string) => codes[locker] === code
