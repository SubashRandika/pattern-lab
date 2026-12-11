import Link from 'next/link'
import { buttonClass } from '@/components/ui/button'
import { Message, PageHeader } from '@/components/ui/display'

export const metadata = { title: 'Challenge Arena' }
export default function Page() {
  return <><PageHeader title="Challenge Arena">Build the pattern yourself and have its behaviour checked.</PageHeader><Message kind="empty" title="No challenges yet" action={<Link href="/library" className={buttonClass()}>Browse patterns</Link>}>Each lesson ends with a challenge. They will be listed here.</Message></>
}
