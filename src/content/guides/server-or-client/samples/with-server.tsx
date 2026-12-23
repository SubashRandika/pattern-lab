import { getAnimal } from './animals'

export async function FeedingTimes({ id }: { id: string }) {
  const { feedings } = await getAnimal(id)

  return (
    <section>
      <h2>Feeding times</h2>
      <ul>
        {feedings.map((time) => (
          <li key={time}>{time}</li>
        ))}
      </ul>
    </section>
  )
}
