import Link from 'next/link'
import { Page, PageHeader, Region } from '@/components/ui/display'
import { NameCard } from '@/features/settings/name-card'
import { SavedProgressCard } from '@/features/settings/saved-progress-card'
import { ThemeToggle } from '@/components/shell/theme-toggle'

export const metadata = { title: 'Settings' }
export default function SettingsPage() {
  return (
    <Page>
      <PageHeader title="Settings">Saved in this browser only.</PageHeader>
      <NameCard />
      <Region className="flex items-center justify-between gap-4"><div><h2 className="mb-1 text-xl">Theme</h2><p className="text-fg-2">Switch between dark and light.</p></div><ThemeToggle /></Region>
      <SavedProgressCard />
      <p className="border-t-[3px] border-fg pt-6"><Link href="/design-system" className="underline underline-offset-4 hover:no-underline">View the design system</Link></p>
    </Page>
  )
}
