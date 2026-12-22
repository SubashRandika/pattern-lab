import { submission, type Submission } from './submission'

const paused: Submission = { name: 'paused', film: 'harbour.mp4', sent: 40, tries: 1 }

// Pause was pressed, and the part on its way arrives.
const after = submission(paused, { type: 'progress', sent: 50 })
console.log(after)
