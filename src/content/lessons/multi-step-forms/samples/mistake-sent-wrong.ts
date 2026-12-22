import { inbox, type Answers } from './rescue'

export function sendApplication(answers: Answers) {
  return inbox.send(answers)
}
