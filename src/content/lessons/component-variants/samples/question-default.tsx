import { Button } from './button'

type Machine = { name: string; tone?: 'main' | 'danger' }

export const StartButton = ({ machine }: { machine: Machine }) => (
  <Button tone={machine.tone}>Start {machine.name}</Button>
)

export const Page = () => <StartButton machine={{ name: 'dryer 2' }} />
