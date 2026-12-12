import { castFor, lessonsIn, paths, questionGoals, topics } from '@/content'
import { Overview } from '@/features/overview/overview'

export default function OverviewPage() {
  const path = paths[0]
  if (!path) throw new Error('There are no learning paths')
  return <Overview topics={topics} paths={paths} path={path} lessons={lessonsIn(path)} goals={questionGoals} casts={Object.fromEntries(topics.map((t) => [t.id, castFor(t.id)]))} />
}
