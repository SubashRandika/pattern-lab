import { visibleRows } from './visible'

// The box is 100 pixels high, each row is 25, and the box is scrolled down by 40 rows.
export const range = visibleRows(40, 100, 25, 10000, 2)
