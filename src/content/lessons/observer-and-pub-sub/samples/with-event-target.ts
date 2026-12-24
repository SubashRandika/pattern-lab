type TrainPassed = CustomEvent<{ train: string }>
const track = new EventTarget()

export function tellTrain(train: string) {
  track.dispatchEvent(new CustomEvent('passed', { detail: { train } }))
}

export function listenToTrains(react: (train: string) => void) {
  const listener = (event: Event) => {
    react((event as TrainPassed).detail.train)
  }
  track.addEventListener('passed', listener)
  return () => track.removeEventListener('passed', listener)
}
