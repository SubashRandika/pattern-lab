'use client'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { CircleAlert, CircleCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CodeBlock } from '@/components/ui/code-block'
import { Pips, Skeleton, Status } from '@/components/ui/display'
import { Inline } from '@/components/ui/inline'
import { questionLabels } from '@/content/labels'
import type { Question } from '@/content/schema'
import { rules } from '@/engines/progress/rules'
import { bestScore } from '@/engines/progress/summary'
import { recordEvidence, useProgress } from '@/engines/progress/use-progress'
import { Row } from '@/features/lesson/row'
import { LevelNow, type LessonRef } from '@/features/progress/next-level'
import type { CodeLine } from '@/lib/code'
import { useSetting } from '@/lib/local-setting'
import type { Cast } from '@/lib/shapes'
import { attempts, endAttempt, saveAnswer, startAttempt, type Attempt } from './attempt'
import { feedbackOn, grade, shuffled, type Choice } from './grade'
import { LinePicker } from './line-picker'

type Props = {
  lesson: LessonRef
  title: string
  about: string
  /** Where the learner is in the lesson. Shown above every question. */
  head: ReactNode
  questions: Question[]
  objectives: string[]
  /** The code questions ask about, by file name. */
  code: Record<string, CodeLine[]>
  cast: Cast
}

const percent = (score: number) => `${Math.round(score)}%`
const choicesOf = (question: Question, seed: number, index: number): { value: Choice; text: string }[] =>
  question.kind === 'boolean' ? [{ value: 'true', text: 'True' }, { value: 'false', text: 'False' }]
    : 'options' in question ? shuffled(question.options.length, seed + index).map((i) => ({ value: String(i), text: question.options[i]!.text }))
    : []

/** One question. Once checked, the answer is final. */
function QuestionView({ question, index, count, seed, checked, code, cast, head, title, onCheck, onNext }: {
  question: Question; index: number; count: number; seed: number; checked: Choice | null; code: CodeLine[] | undefined
  cast: Cast; head: ReactNode; title: string; onCheck: (choice: Choice) => void; onNext: () => void
}) {
  const [picked, setPicked] = useState<Choice | null>(null)
  const prompt = useRef<HTMLHeadingElement>(null)
  useEffect(() => prompt.current?.focus(), [])
  const choice = checked ?? picked
  const feedback = checked === null ? null : feedbackOn(question, checked)
  const isLast = index === count - 1
  const file = 'sample' in question ? question.sample.split('/').at(-1)! : ''

  return (
    <Row tall code={code && (question.kind === 'spot-bug'
      ? <LinePicker form="question" title={file} code={code} value={choice} disabled={checked !== null} right={feedback?.right ?? null} onChange={setPicked} />
      : <CodeBlock fill title={file} code={code} />)}>
      {head}
      <h2 id="section-title" className="sr-only">{title}</h2>
      <div className="max-w-sm space-y-2"><p className="text-fg-2">Question {index + 1} of {count}</p><Pips done={index + (checked === null ? 0 : 1)} total={count} label="questions answered" /></div>
      <form id="question" className="space-y-5" onSubmit={(event) => { event.preventDefault(); if (checked !== null) onNext(); else if (picked !== null) onCheck(picked) }}>
        <div>
          <h3 ref={prompt} id="prompt" tabIndex={-1} className="text-2xl leading-8 outline-none"><Inline text={question.prompt} cast={cast} /></h3>
          <p className="mt-2 text-fg-2">{questionLabels[question.kind]}</p>
        </div>
        {question.kind !== 'spot-bug' && (
          <div role="radiogroup" aria-labelledby="prompt" className="border-t border-line">
            {choicesOf(question, seed, index).map(({ value, text }) => {
              const marked = checked === value
              return (
                <label key={value} className={`flex items-start gap-3 border-b border-l-[6px] border-b-line px-3 py-3 ${choice === value ? 'border-l-accent bg-surface' : 'border-l-transparent'} ${checked === null ? 'cursor-pointer hover:bg-hover' : ''} ${checked !== null && !marked ? 'text-fg-2' : ''} has-focus-visible:outline-3 has-focus-visible:-outline-offset-3 has-focus-visible:outline-focus`}>
                  <input type="radio" name="answer" value={value} checked={choice === value} disabled={checked !== null} onChange={() => setPicked(value)} className="mt-1.5 size-4 shrink-0 accent-fg outline-none" />
                  <span className="min-w-0 flex-1 break-words"><Inline text={text} cast={cast} /></span>
                  {marked && (feedback?.right ? <CircleCheck aria-label="Right" role="img" className="mt-1 size-5 shrink-0 text-success" /> : <CircleAlert aria-label="Not right" role="img" className="mt-1 size-5 shrink-0 text-error" />)}
                </label>
              )
            })}
          </div>
        )}
        {question.kind === 'spot-bug' && checked === null && <p>{picked === null ? 'Select a line in the code.' : `You selected line ${picked}.`}</p>}
        <div role="status" className="min-h-24">
          {feedback && <><p><Status tone={feedback.right ? 'success' : 'error'}>{feedback.right ? 'Right' : 'Not quite'}</Status></p><p className="mt-1"><Inline text={feedback.text} cast={cast} /></p></>}
        </div>
        {checked === null
          ? <Button type="submit" variant="primary" aria-disabled={picked === null}>Check answer</Button>
          : <Button key="next" type="submit" variant="primary">{isLast ? 'See your result' : 'Next question'}</Button>}
      </form>
    </Row>
  )
}

type Result = { score: number; wrong: string[] }

export function Assessment({ lesson, title, about, head, questions, objectives, code, cast }: Props) {
  const lessonId = lesson.id
  const { evidence, status } = useProgress()
  const attempt: Attempt | undefined = useSetting(attempts)[lessonId]
  /** The question on screen, once the learner has begun. */
  const [current, setCurrent] = useState<{ index: number; seed: number; checked: Choice | null } | null>(null)
  const [result, setResult] = useState<Result | null>(null)
  const resultTitle = useRef<HTMLHeadingElement>(null)
  useEffect(() => { if (result && !current) resultTitle.current?.focus() }, [result, current])

  const best = bestScore(evidence, lessonId)
  const answered = attempt ? questions.findIndex((q) => attempt.answers[q.id] === undefined) : -1

  function begin() {
    startAttempt(lessonId)
    setResult(null)
    setCurrent({ index: 0, seed: attempts.get()[lessonId]!.seed, checked: null })
  }
  function check(index: number, choice: Choice) {
    const question = questions[index]!
    saveAnswer(lessonId, question.id, choice)
    setCurrent((now) => now && { ...now, checked: choice })
    if (index < questions.length - 1) return
    const finished = grade(questions, attempts.get()[lessonId]?.answers ?? {})
    setResult(finished)
    endAttempt(lessonId)
    void recordEvidence({ type: 'assessment-submitted', lessonId, ...finished })
  }

  if (current) {
    const question = questions[current.index]!
    return (
      <QuestionView key={question.id} question={question} index={current.index} count={questions.length} seed={current.seed} checked={current.checked} head={head} title={title} cast={cast}
        code={'sample' in question ? code[question.sample] : undefined} onCheck={(choice) => check(current.index, choice)}
        onNext={() => setCurrent(result ? null : { ...current, index: current.index + 1, checked: null })} />
    )
  }

  if (result) {
    const passed = result.score >= rules.passScore
    const right = questions.length - result.wrong.length
    return (
      <Row tall>
        {head}
        <h2 id="section-title" className="sr-only">{title}</h2>
        <div className="space-y-3">
          <h3 ref={resultTitle} tabIndex={-1} className="text-5xl outline-none">{right} of {questions.length} right</h3>
          <p className="text-lg"><Status tone={passed ? 'success' : 'warning'}>{passed ? 'Passed' : 'Not passed yet'}</Status></p>
          <p>{passed ? `You scored ${percent(result.score)}.` : `You scored ${percent(result.score)}, and you need ${rules.passScore}%. Look at the topics below, then try again.`}</p>
        </div>
        {result.wrong.length > 0 && (
          <div>
            <h4 className="font-display text-xl font-bold">Worth another look</h4>
            <ul className="mt-2 border-t border-line">
              {questions.filter((q) => result.wrong.includes(q.id)).map((q) => <li key={q.id} className="border-b border-line py-3"><Inline text={q.prompt} cast={cast} /><p className="text-fg-2">Goal: {objectives[q.objective]}</p></li>)}
            </ul>
          </div>
        )}
        <LevelNow lesson={lesson} />
        <Button variant={passed ? 'secondary' : 'primary'} onClick={begin}>Take it again</Button>
      </Row>
    )
  }

  return (
    <Row>
      <div className="mb-6">{head}</div>
      <h2 id="section-title" className="text-4xl">{title}</h2>
      <p className="text-lg text-fg-2">{about}</p>
      <ul className="list-disc space-y-1.5 pl-5">
        <li>{questions.length} questions, one at a time</li>
        <li>You need {rules.passScore}% to pass</li>
        <li>Each answer is final, but you can take the assessment as often as you like</li>
      </ul>
      {status === 'loading' ? <Skeleton className="h-11 w-48" /> : (
        <>
          {best !== null && <p>Your best score: <strong>{percent(best)}</strong> {best >= rules.passScore ? <Status tone="success">Passed</Status> : <span className="text-fg-2">(not passed yet)</span>}</p>}
          {answered > 0 ? (
            <div className="flex flex-wrap gap-3">
              <Button variant="primary" onClick={() => setCurrent({ index: answered, seed: attempt!.seed, checked: null })}>Continue at question {answered + 1}</Button>
              <Button onClick={begin}>Start again</Button>
            </div>
          ) : <Button variant="primary" onClick={begin}>{best === null ? 'Start the assessment' : 'Take it again'}</Button>}
        </>
      )}
    </Row>
  )
}
