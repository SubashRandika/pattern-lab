// data/rehearsals.ts
import { send } from './api'

export function reportLate(id: number, minutes: number) {
  return send(`/rehearsals/${id}/late`, { minutes })
}
