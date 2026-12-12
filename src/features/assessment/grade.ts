import type { Question } from '@/content/schema'

/** What the learner picked: the position of an option in the content, "true" or "false", or a line number. */
export type Choice = string

export type Feedback = { right: boolean; text: string }

/** Says whether an answer is right and why. A wrong answer is explained without giving the right one. */
export function feedbackOn(question: Question, choice: Choice): Feedback {
  switch (question.kind) {
    case 'boolean':
      return { right: String(question.answer) === choice, text: question.because }
    case 'spot-bug': {
      const right = String(question.line) === choice
      return { right, text: right ? question.because : `Line ${choice} is not the cause. Follow what happens step by step, and look for the line that makes it so.` }
    }
    default: {
      const option = question.options[Number(choice)]
      if (!option) throw new Error(`Question ${question.id} has no option ${choice}`)
      return { right: option.correct, text: option.because }
    }
  }
}

/** The score in percent, and the questions answered wrongly or not at all. */
export function grade(questions: readonly Question[], answers: Readonly<Record<string, Choice>>): { score: number; wrong: string[] } {
  const wrong = questions.filter((q) => answers[q.id] === undefined || !feedbackOn(q, answers[q.id]!).right).map((q) => q.id)
  return { score: ((questions.length - wrong.length) / questions.length) * 100, wrong }
}

/** A small repeatable random number generator (mulberry32). The same seed gives the same order after a reload. */
function random(seed: number) {
  let state = seed >>> 0
  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** The order to show `count` options in. The content lists the right one first, so they must be shuffled. */
export function shuffled(count: number, seed: number): number[] {
  const next = random(seed)
  const order = Array.from({ length: count }, (_, i) => i)
  for (let i = count - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1))
    ;[order[i], order[j]] = [order[j]!, order[i]!]
  }
  return order
}
