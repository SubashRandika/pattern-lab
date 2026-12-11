import { PageHeader } from '@/components/ui/display'
import { topics } from '@/content'
import { Library } from '@/features/library/library'

export const metadata = { title: 'Pattern Library' }
export default function Page() {
  return <><PageHeader title="Pattern Library">Find a pattern by the problem you have or the name you heard.</PageHeader><Library topics={topics} /></>
}
