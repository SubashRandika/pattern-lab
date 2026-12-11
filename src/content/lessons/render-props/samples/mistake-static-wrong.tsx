import type { ReactNode } from 'react'

function Card({ renderBody }: { renderBody: () => ReactNode }) {
  return <section>{renderBody()}</section>
}

export const welcome = <Card renderBody={() => <p>Welcome!</p>} />
