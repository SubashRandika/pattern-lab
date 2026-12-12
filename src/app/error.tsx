'use client'
import { Button } from '@/components/ui/button'
import { Message, Page } from '@/components/ui/display'

export default function ErrorPage({ retry }: { error: unknown; retry: () => void }) {
  return <Page><h1 className="sr-only">Something went wrong</h1><Message kind="error" title="This page could not be shown" action={<Button onClick={retry}>Try again</Button>}>Your saved progress is not affected.</Message></Page>
}
