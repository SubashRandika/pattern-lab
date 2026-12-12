import { Page, PageHeader } from '@/components/ui/display'
import { paths, questionGoals, topics } from '@/content'
import { LevelGuide } from '@/features/mastery/level-guide'
import { Mastery } from '@/features/mastery/mastery'

export const metadata = { title: 'Mastery Tracker' }
export default function MasteryPage() {
  return <Page><PageHeader title="Mastery Tracker">What you have shown you can do, and what comes next.</PageHeader><Mastery topics={topics} paths={paths} goals={questionGoals} /><LevelGuide /></Page>
}
