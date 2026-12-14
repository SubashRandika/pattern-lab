import { Quiz, type Question } from './quiz'

const questions: Question[] = [
  { id: 'q1', text: 'Which is the largest planet?', options: ['Mars', 'Jupiter', 'Venus'], right: 'Jupiter' },
  { id: 'q2', text: 'How many legs does a spider have?', options: ['6', '8', '10'], right: '8' },
  { id: 'q3', text: 'What is frozen water called?', options: ['Steam', 'Ice', 'Fog'], right: 'Ice' },
]

export function App() {
  return <Quiz questions={questions} />
}
