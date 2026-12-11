import { PageHeader } from '@/components/ui/display'
import { topics } from '@/content'
import { Mastery } from '@/features/mastery/mastery'

export const metadata = { title: 'Mastery Tracker' }
export default function Page() {
  return <><PageHeader title="Mastery Tracker">What you have shown you can do, and what comes next.</PageHeader><Mastery topics={topics} /></>
}
