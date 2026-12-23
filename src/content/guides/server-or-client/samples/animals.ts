import 'server-only'

// Stands for the zoo's database.
const animals = [
  {
    id: 'red-panda',
    name: 'Red panda',
    about: 'Red pandas sleep in the trees for most of the day. …',
    feedings: ['10:30', '14:00', '16:15'],
    photos: [
      { src: '/red-panda-1.jpg', alt: 'A red panda asleep on a branch' },
      { src: '/red-panda-2.jpg', alt: 'A red panda eating bamboo' },
    ],
    vetNotes: 'Limps on cold mornings. New medicine since Monday.',
  },
]

export async function getAnimal(id: string) {
  const animal = animals.find((one) => one.id === id)
  if (!animal) throw new Error(`No animal called ${id}`)
  return animal
}
