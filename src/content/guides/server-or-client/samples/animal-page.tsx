import { getAnimal } from './animals'
import { FavouriteButton } from './favourite-button'
import { NextFeeding } from './next-feeding'
import { PhotoViewer } from './photo-viewer'

export default async function AnimalPage() {
  const { id, name, about, feedings, photos } = await getAnimal('red-panda')

  return (
    <main>
      <h1>{name}</h1>
      <FavouriteButton id={id} />
      <p>{about}</p>
      <h2>Feeding times</h2>
      <ul>
        {feedings.map((time) => (
          <li key={time}>{time}</li>
        ))}
      </ul>
      <NextFeeding times={feedings} />
      <PhotoViewer photos={photos} />
    </main>
  )
}
