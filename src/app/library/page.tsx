import { guides, topics } from '@/content'
import { Library } from '@/features/library/library'

export const metadata = { title: 'Pattern Library' }
export default function LibraryPage() {
  return <Library topics={topics} guides={guides.map(({ id, slug, title, summary, figure, approaches }) => ({ id, slug, title, summary, figure, lessons: approaches.flatMap((a) => a.lesson ?? []) }))} />
}
