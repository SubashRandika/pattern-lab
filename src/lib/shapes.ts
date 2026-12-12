/** The shapes that stand for the named parts of a lesson. A lesson uses each at most once, so the shape identifies the part. */
export const shapes = ['square', 'circle', 'triangle', 'bar', 'ring', 'frame'] as const
export type Shape = (typeof shapes)[number]

/** Each shape a lesson uses, with every name that part goes by in text and code. */
export type Cast = Partial<Record<Shape, string[]>>

/** One piece of a pattern's picture, on a canvas 200 wide and 130 high. `cut` makes a hole. */
export type FigureMark =
  | { shape: Shape; box: [x: number, y: number, width: number, height: number]; cut?: boolean | undefined }
  | { arrow: [x1: number, y1: number, x2: number, y2: number] }

export const shapeOf = (cast: Cast, name: string): Shape | undefined => shapes.find((s) => cast[s]?.includes(name))

/** Each shape as an icon, on a canvas 20 by 20. Hollow ones are drawn as an outline. */
export const shapeIcons: Record<Shape, { d: string; hollow?: true }> = {
  square: { d: 'M0 0H20V20H0z' },
  circle: { d: 'M10 0A10 10 0 1 1 10 20A10 10 0 1 1 10 0z' },
  triangle: { d: 'M10 1.5L18.8 18.5H1.2z' },
  bar: { d: 'M0 5H20V15H0z' },
  ring: { d: 'M10 2A8 8 0 1 1 10 18A8 8 0 1 1 10 2z', hollow: true },
  frame: { d: 'M2 2H18V18H2z', hollow: true },
}
