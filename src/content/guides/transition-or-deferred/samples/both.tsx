import { SearchPage } from './with-deferred'
import { SongBrowser } from './with-transition'

/** One app, two screens: the browser owns its filter; the results receive the query. */
export function MusicApp() {
  return (
    <>
      <SongBrowser />
      <SearchPage />
    </>
  )
}
