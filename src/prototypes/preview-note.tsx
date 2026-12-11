import { Badge } from '@/components/ui/display'

export function PreviewNote({ children }: { children: string }) {
  return <p className="mb-6 flex flex-wrap items-center gap-3 text-sm text-fg-2"><Badge tone="info">Layout preview</Badge>{children}</p>
}
