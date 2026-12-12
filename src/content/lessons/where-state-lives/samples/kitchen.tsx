import { Page as RecipeBrowser } from './recipes'
import { Note } from './note'

// Neither the note nor the heading needs to know which recipe is chosen.
export function Kitchen() {
  return (
    <>
      <h1>Kitchen</h1>
      <Note />
      <RecipeBrowser />
    </>
  )
}
