import { inbox, whatApplies, type Answers } from './rescue'

export function sendApplication(answers: Answers) {
  return inbox.send(whatApplies(answers))
}
