import { cache } from 'react'
import { db } from './studio'

// The courses change twice a year. Ask the database once.
export const getCourses = cache(() => db.courses())
