import { useState } from 'react'

export function Films() {
  const [films, setFilms] = useState(['Nosferatu', 'Metropolis'])

  const sort = () => {
    films.sort()
    setFilms(films)
  }

  return <button onClick={sort}>{films.join(', ')}</button>
}
