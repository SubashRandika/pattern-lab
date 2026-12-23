import { Fold } from './fold'
import { RouteNotes } from './route-notes'

export function RouteFold({ route }: { route: string }) {
  return (
    <Fold title="The way up">
      <RouteNotes text={route} />
    </Fold>
  )
}
