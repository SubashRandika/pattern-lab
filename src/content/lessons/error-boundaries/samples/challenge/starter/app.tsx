import { createParcelPage } from './parcel-page'

const ParcelPage = createParcelPage({
  VanMap: ({ id }) => <figure aria-label="Van">The van for {id} is on Mill Lane</figure>,
  Suggestions: ({ id }) => {
    if (id === 'PX-1042') throw new Error('The shop did not answer')
    return <section aria-label="Suggestions">Packing tape, gift wrap</section>
  },
  report: (error, where) => console.info('Reported:', error.message, where),
})

export function App() {
  return <ParcelPage />
}
