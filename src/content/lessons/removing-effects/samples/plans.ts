import type { Plan } from './types'

export const fullBody: Plan = {
  name: 'Full body',
  exercises: [{ name: 'Squats', sets: 3 }, { name: 'Push-ups', sets: 3 }, { name: 'Lunges', sets: 2 }, { name: 'Plank', sets: 2 }],
}

export const legs: Plan = {
  name: 'Legs',
  exercises: [{ name: 'Squats', sets: 4 }, { name: 'Lunges', sets: 3 }],
}
