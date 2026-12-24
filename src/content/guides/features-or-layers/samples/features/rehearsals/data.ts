// features/rehearsals/data.ts
import { send } from '../../shared/api'

export function reportLate(id: number, minutes: number) {
  return send(`/rehearsals/${id}/late`, { minutes })
}
