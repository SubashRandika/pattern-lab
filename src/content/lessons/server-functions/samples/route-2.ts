import { db } from './food-bank'
import { volunteerId } from './session'

// app/api/take-shift/route.ts
export async function POST(request: Request) {
  const volunteer = await volunteerId()
  if (!volunteer) {
    return Response.json({ text: 'Please sign in first.' }, { status: 401 })
  }

  const { shiftId } = await request.json()
  const taken = await db.take(shiftId, volunteer)
  const text = taken
    ? 'It is yours. See you there!'
    : 'This shift is not free any more.'
  return Response.json({ text })
}
