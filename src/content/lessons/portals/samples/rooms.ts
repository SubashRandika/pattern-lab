export type Status = 'To clean' | 'Clean' | 'Fault reported' | 'Blocked'
export type Room = { number: string; status: Status }

export const today: Room[] = ['101', '102', '103', '104', '105', '106', '107', '108', '109', '110', '111', '112']
  .map((number) => ({ number, status: 'To clean' }))

/** What the menu offers, and the status each one gives the room. */
export const choices = [['Mark clean', 'Clean'], ['Report a fault', 'Fault reported'], ['Block the room', 'Blocked']] as const
