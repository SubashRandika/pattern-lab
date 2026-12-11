import Link from 'next/link'
import { Card, PageHeader } from '@/components/ui/display'
import { NameCard } from '@/features/settings/name-card'
import { SavedProgressCard } from '@/features/settings/saved-progress-card'
import { ThemeToggle } from '@/components/shell/theme-toggle'

export const metadata = { title: 'Settings' }
export default function Page() {
  return (
    <>
      <PageHeader title="Settings">Saved in this browser only.</PageHeader>
      <NameCard />
      <Card className="mt-4 flex items-center justify-between gap-4"><div><h2 className="font-semibold">Theme</h2><p className="text-fg-2">Switch between dark and light.</p></div><ThemeToggle /></Card>
      <SavedProgressCard />
      <p className="mt-6"><Link href="/design-system" className="text-accent underline underline-offset-4">View the design system</Link></p>
    </>
  )
}
