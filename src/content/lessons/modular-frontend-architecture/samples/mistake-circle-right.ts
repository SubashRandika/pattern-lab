// modules/rides/index.ts imports no other module
export const liftCount = 8
export const createSign = (opensAt: string) => `The rides open at ${opensAt}`

// app/modules.ts knows both
const opensAt = '9:00' // import { opensAt } from '../modules/tickets'
export const sign = createSign(opensAt)
