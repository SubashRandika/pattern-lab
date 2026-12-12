import type { Guide } from '@/content/schema'

type Question = Guide['decide'][number]
type Answer = Question['answers'][number]
export type Choice = Extract<Answer, { choose: string }>

export type Walk = {
  /** The questions answered so far, with the answers. */
  said: { question: Question; answer: Answer }[]
  /** What to ask now, or null once there is a choice. */
  next: Question | null
  choice: Choice | null
}

/** Follows the answers, given by position, from the first question. */
export function walk(questions: readonly Question[], picked: readonly number[]): Walk {
  const said: Walk['said'] = []
  let question = questions[0]!
  for (const index of picked) {
    const answer = question.answers[index]!
    said.push({ question, answer })
    if ('choose' in answer) return { said, next: null, choice: answer }
    question = questions.find((q) => q.id === answer.to)!
  }
  return { said, next: question, choice: null }
}
