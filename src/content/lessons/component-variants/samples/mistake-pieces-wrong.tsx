type Machine = { name: string; state: 'free' | 'washing' | 'blocked' }

export const MachineTag = ({ machine }: { machine: Machine }) => (
  <span className={`tag tone-${machine.state}`}>
    {machine.name}: {machine.state}
  </span>
)
