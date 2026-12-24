import { connectScale } from './scale-driver'

// The scale at the counter. A module runs once, so it connects once.
export const counterScale = connectScale('USB 1')
