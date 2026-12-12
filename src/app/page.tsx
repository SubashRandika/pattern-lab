import { castFor, lessonsIn, paths, topics } from '@/content'
import { Overview } from '@/features/overview/overview'

export default function OverviewPage() {
  const path = paths[0]
  if (!path) throw new Error('There are no learning paths')
  return <Overview topics={topics} path={path} lessons={lessonsIn(path)} casts={Object.fromEntries(topics.map((t) => [t.id, castFor(t.id)]))} />
}
