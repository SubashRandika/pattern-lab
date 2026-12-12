import { topics } from '@/content'
import { Library } from '@/features/library/library'

export const metadata = { title: 'Pattern Library' }
export default function LibraryPage() {
  return <Library topics={topics} />
}
