/** Somebody who stands at the gate of a ride. */
export type Rider = { id: string; heightCm: number }

export const isTallEnough = (rider: Rider) => rider.heightCm >= 120

export const riders: Rider[] = [
  { id: 'v1', heightCm: 148 },
  { id: 'v2', heightCm: 171 },
  { id: 'v9', heightCm: 165 },
]
