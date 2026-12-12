import { Page, PageHeader } from '@/components/ui/display'
import { Showcase } from '@/features/design-system/showcase'

export const metadata = { title: 'Design system' }
export default function DesignSystemPage() { return <Page><PageHeader title="Design system">Every component and its states.</PageHeader><Showcase /></Page> }
