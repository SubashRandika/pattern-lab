import Link from 'next/link'
import { buttonClass } from '@/components/ui/button'
import { Message, Page } from '@/components/ui/display'

export default function NotFound() {
  return <Page><h1 className="sr-only">Page not found</h1><Message kind="empty" title="This page does not exist" action={<Link href="/library" className={buttonClass()}>Browse patterns</Link>}>The address may be wrong, or the lesson is not published.</Message></Page>
}
