import { createBus } from './create-bus'

/** A train has passed the sensor. */
export const trainPassed = createBus<{ train: string }>()
