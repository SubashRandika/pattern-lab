import type { ReactNode } from 'react'
import { Info } from 'lucide-react'
import { CodeBlock } from '@/components/ui/code-block'
import { Status } from '@/components/ui/display'
import { Inline } from '@/components/ui/inline'
import { ScrollArea } from '@/components/ui/scroll-area'
import { castFor, sampleCode } from '@/content'
import type { Block } from '@/content/schema'
import type { LineRange } from '@/lib/code'
import { Evolution } from './evolution'
import { Row } from './row'

const fileName = (sample: string) => sample.split('/').at(-1)!

/** `fill` is for code in a row, which scrolls inside its own column. */
export async function Sample({ topicId, sample, marks, fill }: { topicId: string; sample: string; marks?: LineRange; fill?: boolean }) {
  return <CodeBlock title={fileName(sample)} code={await sampleCode(topicId, sample)} marks={marks && [marks]} fill={fill} />
}

export function BeforeAfter({ topicId, before, after }: { topicId: string; before: string; after: string }) {
  return (
    <div className="overflow-y-auto">
      <p className="px-4 pb-2 pt-4"><Status tone="error">Avoid</Status></p><Sample topicId={topicId} sample={before} />
      <p className="px-4 pb-2 pt-6"><Status tone="success">Better</Status></p><Sample topicId={topicId} sample={after} />
    </div>
  )
}

type CodeKind = Extract<Block, { type: 'code' | 'compare' | 'evolution' }>
type TextKind = Exclude<Block, CodeKind>
const isCode = (block: Block): block is CodeKind => block.type === 'code' || block.type === 'compare' || block.type === 'evolution'

function TextBlock({ topicId, block }: { topicId: string; block: TextKind }) {
  const cast = castFor(topicId)
  switch (block.type) {
    case 'heading':
      return <h3 className="pt-4 text-2xl first:pt-0">{block.text}</h3>
    case 'prose':
      return <p className="max-w-[42rem]"><Inline text={block.text} cast={cast} /></p>
    case 'callout':
      return (
        <aside className="max-w-[42rem] bg-surface p-5">
          <p className="mb-1 flex items-center gap-2 font-bold"><Info aria-hidden className="size-4" />{block.title}</p>
          <p><Inline text={block.text} cast={cast} /></p>
        </aside>
      )
    case 'list':
      return <ul className="max-w-[42rem] list-disc space-y-2.5 pl-5">{block.items.map((item) => <li key={item}><Inline text={item} cast={cast} /></li>)}</ul>
    case 'table':
      return (
        <ScrollArea label={`Table: ${block.head.join(', ')}`} className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="border-b-[3px] border-fg font-display text-lg"><tr>{block.head.map((cell) => <th key={cell} scope="col" className="py-2 pr-6">{cell}</th>)}</tr></thead>
            <tbody className="divide-y divide-line">
              {block.rows.map((row) => <tr key={row.join()}>{row.map((cell, i) => <td key={i} className="py-3 pr-6 align-top"><Inline text={cell} cast={cast} /></td>)}</tr>)}
            </tbody>
          </table>
        </ScrollArea>
      )
  }
}

const Texts = ({ topicId, blocks }: { topicId: string; blocks: TextKind[] }) => blocks.map((block, i) => <TextBlock key={i} topicId={topicId} block={block} />)

async function CodeRow({ topicId, block, tall, children }: { topicId: string; block: CodeKind; tall: boolean; children: ReactNode }) {
  switch (block.type) {
    case 'code':
      return <Row tall={tall} code={<Sample fill topicId={topicId} sample={block.sample} marks={block.marks} />}>{children}</Row>
    case 'compare':
      return <Row tall={tall} code={<BeforeAfter topicId={topicId} before={block.before} after={block.after} />}>{children}<p><Inline text={block.caption} cast={castFor(topicId)} /></p></Row>
    case 'evolution': {
      const steps = await Promise.all(block.steps.map(async (s) => ({ label: s.label, note: s.note, file: fileName(s.sample), lines: s.marks, code: await sampleCode(topicId, s.sample) })))
      return <Evolution tall={tall} steps={steps} cast={castFor(topicId)}>{children}</Evolution>
    }
  }
}

/** Each piece of code goes beside the words that lead up to it. `head` opens the first row, which fills the window when the page starts with it. */
export function BlockRows({ topicId, blocks, head, tall = true }: { topicId: string; blocks: Block[]; head: ReactNode; tall?: boolean }) {
  const rows: { text: TextKind[]; code?: CodeKind }[] = [{ text: [] }]
  for (const block of blocks) {
    if (!isCode(block)) rows.at(-1)!.text.push(block)
    else { rows.at(-1)!.code = block; rows.push({ text: [] }) }
  }
  return (
    <div className="divide-y-[3px] divide-fg">
      {rows.filter((row) => row.code || row.text.length > 0).map(({ text, code }, i) => {
        const words = <>{i === 0 && head}<Texts topicId={topicId} blocks={text} /></>
        return code ? <CodeRow key={i} tall={tall && i === 0} topicId={topicId} block={code}>{words}</CodeRow> : <Row key={i}>{words}</Row>
      })}
    </div>
  )
}

/** One column to read from top to bottom. */
export function BlockColumn({ topicId, blocks, head }: { topicId: string; blocks: Block[]; head: ReactNode }) {
  return (
    <div className="mx-auto max-w-[56rem] space-y-5 px-5 py-8 text-[17px] leading-7 md:px-8">
      {head}
      {blocks.map((block, i) => {
        if (!isCode(block)) return <TextBlock key={i} topicId={topicId} block={block} />
        if (block.type === 'code') return <Sample key={i} topicId={topicId} sample={block.sample} marks={block.marks} />
        if (block.type === 'compare') return <div key={i}><BeforeAfter topicId={topicId} before={block.before} after={block.after} /><p className="mt-3"><Inline text={block.caption} cast={castFor(topicId)} /></p></div>
        throw new Error('Code that changes step by step needs the two-column layout')
      })}
    </div>
  )
}
