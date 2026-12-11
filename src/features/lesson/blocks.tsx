import { Info } from 'lucide-react'
import { CodeBlock } from '@/components/ui/code-block'
import { Badge } from '@/components/ui/display'
import { Inline } from '@/components/ui/inline'
import { sampleCode } from '@/content'
import type { Block } from '@/content/schema'
import type { LineRange } from '@/lib/code'
import { Evolution } from './evolution'

const fileName = (sample: string) => sample.split('/').at(-1)!

export async function Sample({ topicId, sample, marks, numbered }: { topicId: string; sample: string; marks?: LineRange; numbered?: boolean }) {
  return <CodeBlock title={fileName(sample)} code={await sampleCode(topicId, sample)} marks={marks && [marks]} numbered={numbered} />
}

export async function BeforeAfter({ topicId, before, after }: { topicId: string; before: string; after: string }) {
  return (
    <div className="space-y-4">
      <div className="space-y-2"><Badge tone="error">Avoid</Badge><Sample topicId={topicId} sample={before} /></div>
      <div className="space-y-2"><Badge tone="success">Better</Badge><Sample topicId={topicId} sample={after} /></div>
    </div>
  )
}

async function BlockView({ topicId, block }: { topicId: string; block: Block }) {
  switch (block.type) {
    case 'heading':
      return <h3 className="pt-4 text-xl font-semibold">{block.text}</h3>
    case 'prose':
      return <p className="max-w-2xl text-[17px] leading-7"><Inline text={block.text} /></p>
    case 'callout':
      return (
        <aside className="max-w-2xl rounded-card border border-line border-l-2 border-l-violet bg-surface p-4">
          <p className="mb-1 flex items-center gap-2 font-semibold"><Info aria-hidden className="size-4 text-violet-text" />{block.title}</p>
          <p className="text-fg-2"><Inline text={block.text} /></p>
        </aside>
      )
    case 'list':
      return <ul className="max-w-2xl list-disc space-y-2 pl-5 leading-7 marker:text-fg-3">{block.items.map((item) => <li key={item}><Inline text={item} /></li>)}</ul>
    case 'table':
      return (
        <div className="overflow-x-auto rounded-card border border-line">
          <table className="w-full text-left">
            <thead className="bg-elevated font-display"><tr>{block.head.map((cell) => <th key={cell} scope="col" className="px-4 py-2.5 font-semibold">{cell}</th>)}</tr></thead>
            <tbody className="divide-y divide-line bg-surface">
              {block.rows.map((row) => <tr key={row.join()}>{row.map((cell, i) => <td key={i} className="px-4 py-3 align-top"><Inline text={cell} /></td>)}</tr>)}
            </tbody>
          </table>
        </div>
      )
    case 'code':
      return <Sample topicId={topicId} sample={block.sample} marks={block.marks} />
    case 'compare':
      return <><BeforeAfter topicId={topicId} before={block.before} after={block.after} /><p className="text-fg-2"><Inline text={block.caption} /></p></>
    case 'evolution':
      return <Evolution steps={await Promise.all(block.steps.map(async (s) => ({ label: s.label, note: s.note, file: fileName(s.sample), lines: s.marks, code: await sampleCode(topicId, s.sample) })))} />
  }
}

export function Blocks({ topicId, blocks }: { topicId: string; blocks: Block[] }) {
  return <div className="space-y-5">{blocks.map((block, i) => <BlockView key={i} topicId={topicId} block={block} />)}</div>
}
