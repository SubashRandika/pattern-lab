import { getMember } from './member'
import { db } from './studio'

export async function KilnTimes() {
  const [member, firings] = await Promise.all([getMember(), db.firings()])

  return (
    <p>
      Kiln: {firings.join(', ')}. Your shelf: {member.shelf}
    </p>
  )
}
